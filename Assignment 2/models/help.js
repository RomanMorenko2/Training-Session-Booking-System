const mongoose = require('mongoose');
const Schema = mongoose.Schema;
var querySchema = new Schema({
    query: {
        type: String,
        required: true,
    }
},
{
    timestamps: true
});



    var query = mongoose.model('Query', querySchema);
    module.exports = query;