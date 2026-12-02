const { Schema, model } = require('mongoose')

const VotacaoSchema = new Schema({
    //PARAMS  
    titulo:{type:String, required:true},
    descricao:{type:String, required:true},
    question: {type:String, required:true},
    opcoes:[{ type: String }],
    status: {type:Boolean, required:true},
    isAnonima: { type: Boolean, require: true, default: false },
    permiteMultResp: { type: Boolean, require: true, default: false },
    duracao: { type: Number, required: false },
    respostas:[{ type: Number }],
    is_send:{ type: Boolean, default: false },
    data: {type:String},
    sim: { type: Number, default: 0 },
    nao: { type: Number, default: 0 },
    total: { type: Number, default: 0 },
}, {
    timestamps: false
})

VotacaoSchema.pre('save',function(next){
    this.respostas = new Array(0,0);
    next();
})

module.exports = model('Votacao', VotacaoSchema)