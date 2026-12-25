
const mongoose = require("mongoose")


 const properties = {
    QURAN:[{ CA1:{type:String}, CA2:{type:String}, Ass:{type:String}, Exam: {type:String }}],
    TAJWEED:[{ CA1:{type:String}, CA2:{type:String}, Ass:{type:String}, Exam: {type:String }}],
    TAUHEED:[{ CA1:{type:String}, CA2:{type:String}, Ass:{type:String}, Exam:{type:String }}],
    FIQH:[{ CA1:{type:String},  CA2:{type:String}, Ass:{type:String}, Exam: {type:String }}],
    HADITH:[{ CA1:{type:String}, CA2:{type:String}, Ass:{type:String}, Exam:{type:String }}],
    ARABIC:[{ CA1:{type:String}, CA2:{type:String}, Ass:{type:String}, Exam:{type:String }}],
    AZKHAR:[{ CA1:{type:String}, CA2:{type:String}, Ass:{type:String}, Exam:{type:String }}],
    SIRAH:[{ CA1:{type:String}, CA2:{type:String}, Ass:{type:String}, Exam:{type:String }}],
    HURUF:[{ CA1:{type:String}, CA2:{type:String}, Ass:{type:String}, Exam:{type:String }}],

    moralEthics: {type:String},
    punctuality:{type:String},
    handWriting: {type:String},
    honesty: {type:String},
    fluency: {type:String},
    selfControl: {type:String},
    responsibility:{type:String},
    initiative:{type:String},
    politeness: {type:String},
    headRemark: {type:String},
    classTeacherRemark:{type:String},
   
    // Changed from arrays to simple strings:
    weeks:[{weeks:{ type: String }}],
    terms:[{terms:{ type: String }}], 
    teacherComment:[{teacherComment:{ type: String }}],
    teacherName:[{ teacherName: {type:String}}], 
    teacherSign:[{ teacherSign: {type:String}}],

    mon:[{  date: {type:String}, tajweed: {type:String}, hifz: {type:String}, tajError: {type:String}, hifzError: {type:String}, toV: {type:String}, fromV: {type:String}, chapter: {type:String} }],
    tue:[{  date: {type:String}, tajweed: {type:String}, hifz: {type:String}, tajError: {type:String}, hifzError: {type:String}, toV: {type:String}, fromV: {type:String}, chapter: {type:String} }],
    wed:[{ date: {type:String}, tajweed: {type:String}, hifz: {type:String}, tajError: {type:String}, hifzError: {type:String}, toV: {type:String}, fromV: {type:String}, chapter: {type:String} }],
    thu:[{ date: {type:String}, tajweed: {type:String}, hifz: {type:String}, tajError: {type:String}, hifzError: {type:String}, toV: {type:String}, fromV: {type:String}, chapter: {type:String} }], 
    fri:[{ date: {type:String}, tajweed: {type:String}, hifz: {type:String}, tajError: {type:String}, hifzError: {type:String}, toV: {type:String}, fromV: {type:String}, chapter: {type:String} }], 
    sat:[{ date: {type:String}, tajweed: {type:String}, hifz: {type:String}, tajError: {type:String}, hifzError: {type:String}, toV: {type:String}, fromV: {type:String}, chapter: {type:String} }], 
    sun:[{  date: {type:String}, tajweed: {type:String}, hifz: {type:String}, tajError: {type:String}, hifzError: {type:String}, toV: {type:String}, fromV: {type:String}, chapter: {type:String} }], 
        
    prevStarting: [{ prevStarting: {type:String}}],
    preStopping:[{preStopping: {type:String}}], 
    preScore:[{ preScore: {type:String}}],
    newStarting:  [{newStarting: {type:String}}],
    newStopping:  [{newStopping: {type:String}}],
    newScore:  [{ newScore: {type:String}}],
    hodComment: [{ hodComment: {type:String}}],

    parentName:[{ parentName: {type:String}}],
    parentComment:[{parentComment: {type:String}}],
    parentDate:[{ parentDate: {type:String}}]
};

const termsproperties= {
 
            firstTerm: properties,
            secondTerm: properties,
            thirdTerm: properties
        
}
 const studentData = mongoose.Schema({
    school: {type:String},
    studentName:{type:String},
    class: {type:String},
    term: {type:String},
    session: {type:String},
    admissionNo: {type:String},
    age:{type:String},
    sex: {type:String},
    studentPhoto: {type:String},
    password: {type:String},
    payment:{type:String},

    academicYears: [{
        2026:termsproperties,
        2027:termsproperties,
        2028:termsproperties,
        2029:termsproperties,
        2030:termsproperties,
        2031:termsproperties,
        2032:termsproperties,
        2033:termsproperties,
        2034:termsproperties,
        2035:termsproperties,
        2036:termsproperties,
        2037:termsproperties,
        2038:termsproperties,
        2039:termsproperties,
        2040:termsproperties,
        2041:termsproperties,
        2042:termsproperties,
        2043:termsproperties,
        2044:termsproperties,
        2045:termsproperties,
        2046:termsproperties,
        2047:termsproperties,
        2048:termsproperties,
        2049:termsproperties,
        2050:termsproperties
    }],
});

const Portal = mongoose.model("portal",studentData)

module.exports = { Portal };
