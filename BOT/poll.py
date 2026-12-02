from pymongo import MongoClient
import pprint
import os
import dotenv
import requests
import logging


from telegram import __version__ as TG_VER

try:
    from telegram import __version_info__
except ImportError:
    __version_info__ = (0, 0, 0, 0, 0)  # type: ignore[assignment]

if __version_info__ < (20, 0, 0, "alpha", 1):
    raise RuntimeError(
        f"This example is not compatible with your current PTB version {TG_VER}. To view the "
        f"{TG_VER} version of this example, "
        f"visit https://docs.python-telegram-bot.org/en/v{TG_VER}/examples.html"
    )
from telegram import (
    Update,
)
from telegram.constants import ParseMode
from telegram.ext import (
    Application,
    CallbackContext,
    ContextTypes,
    PollAnswerHandler,
)

# Enable logging
logging.basicConfig(
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s", level=logging.INFO
)
logger = logging.getLogger(__name__)


dotenv.load_dotenv(".env")
keyApi = os.environ.get("KEY_API")
super_group_id = os.environ.get("GROUP_ID")
Mongodb = os.environ.get("MONGO_URL")


client = MongoClient("mongotest", 27017)
db = client['test']
collection_voters = db['users']
collection_polls = db['votacaos']


async def callback_users(context: CallbackContext):
    """O callback que atualiza a lista de usuários do bot"""
    # collection_voters.find()


async def callback_poll(context: CallbackContext):
    """Fecha no Telegram as votações desativadas e envia as que foram (re)ativadas"""

    # Telegram não tem "reabrir poll": se uma votação foi desativada enquanto
    # ainda está aberta no Telegram, fechamos a poll correspondente aqui.
    for poll_id, info in list(context.bot_data.items()):
        pymongo_id = info.get("pymongo_id")
        if not pymongo_id:
            continue
        votacao = collection_polls.find_one({'_id': pymongo_id})
        if votacao and not votacao['status']:
            try:
                await context.bot.stop_poll(info["chat_id"], info["message_id"])
            except Exception as e:
                logger.info(f"Poll {poll_id} já estava encerrada no Telegram: {e}")
            del context.bot_data[poll_id]

    req = collection_polls.find_one({'status': True, 'is_send': False})
    if not req:
        return

    # pprint.pprint(req)
    id = req['_id']
    question = req['question']
    options = req['opcoes']
    is_anonymous = req['isAnonima']
    allows_multiple_answers = req['permiteMultResp']
    message = await context.bot.send_poll(
        chat_id=super_group_id,
        question=question,
        options=options,
        is_anonymous=is_anonymous,
        allows_multiple_answers=allows_multiple_answers,
    )
    # # Save some info about the poll the bot_data for later use in receive_poll_answer
    payload = {
        message.poll.id: {
            "pymongo_id": id,
            "questions": options,
            "message_id": message.message_id,
            "chat_id": super_group_id,
            "answers": 0,
        }
    }
    context.bot_data.update(payload)
    collection_polls.update_one({'_id': id}, {'$set': {'is_send': True}})


async def receive_poll_answer(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Contabiliza o voto, corrigindo a contagem quando o usuário troca ou retira o voto"""
    answer = update.poll_answer
    answered_poll = context.bot_data.get(answer.poll_id)
    if not answered_poll or "questions" not in answered_poll:
        # poll antiga/desconhecida (ex: bot reiniciou), não há o que contar
        return

    questions = answered_poll["questions"]

    # # Aqui você verifica se o usuário pode votar
    logger.info(f"User - {update.effective_user}")
    # logger.info(f"User - {update.effective_user.username}")

    req = collection_polls.find_one({'_id': answered_poll["pymongo_id"]})

    if not req['status']:
        await context.bot.stop_poll(answered_poll["chat_id"], answered_poll["message_id"])
        return

    # Guarda a última escolha de cada usuário pra poder descontar se ele trocar de voto,
    # já que o Telegram manda um novo evento com a seleção inteira a cada mudança.
    voters = answered_poll.setdefault("voters", {})
    user_id = update.effective_user.id
    previous_options = voters.get(user_id, [])
    selected_options = answer.option_ids

    respostas = req['respostas']
    for question_id in previous_options:
        respostas[question_id] -= 1
    for question_id in selected_options:
        respostas[question_id] += 1

    collection_polls.update_one({'_id': answered_poll["pymongo_id"]}, {'$set': {'respostas': respostas}})

    if selected_options:
        voters[user_id] = selected_options
        answer_string = ""
        for question_id in selected_options:
            if question_id != selected_options[-1]:
                answer_string += questions[question_id] + " e "
            else:
                answer_string += questions[question_id]
        await context.bot.send_message(
            answered_poll["chat_id"],
            f"{update.effective_user.mention_html()} votou: {answer_string}!",
            parse_mode=ParseMode.HTML,
        )
    else:
        # option_ids vazio = o usuário retirou o voto que tinha dado antes
        voters.pop(user_id, None)
        await context.bot.send_message(
            answered_poll["chat_id"],
            f"{update.effective_user.mention_html()} retirou o voto.",
            parse_mode=ParseMode.HTML,
        )

    answered_poll["answers"] = len(voters)


def main() -> None:
    """Run bot."""
    # Create the Application and pass it your bot's token.
    application = Application.builder().token(keyApi).build()
    job_queue = application.job_queue

    job_queue.run_repeating(callback_poll, interval=30, first=10)
    # job_queue.run_repeating(callback_users, interval=60, first=10)

    application.add_handler(PollAnswerHandler(receive_poll_answer))

    # Run the bot until the user presses Ctrl-C
    application.run_polling()


if __name__ == "__main__":
    main()
