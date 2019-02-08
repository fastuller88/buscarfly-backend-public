let mongoose = require('mongoose');
let Counters = mongoose.model('Counters');

exports.getNextSequenceValue = function getNextSequenceValue(data, callback){
  console.log("into function getNext")
  Counters.findOneAndUpdate(
    {"_id": data.sequenceName, "id_company": data.idCompany},
    {$inc:{sequence_value:1}},
    {new: true},
    function(err, counter) {
    if (err){
      console.log("Error al incremetar contador")
    }
    else{
      if(counter)
        callback(err, counter);
      else{
        let counterCollection = {
          _id: data.sequenceName,
          id_company: data.idCompany,
          sequence_value: 100
        }
        Counters.insertMany(counterCollection,function(err){
           callback(err, counterCollection);
        });
      }
    }
  });
}
