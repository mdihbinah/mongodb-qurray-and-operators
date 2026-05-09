
// find all data
db.jobs.find().toArray()

// jobs count 
db.jobs.countDocuments()

db.company.countDocuments()

db.jobs.find({location:{$ne: 'Dhaka'}}).toA

db.jobs.find({isRemote:{$eq: true}}).toArray()
db.jobs.find({salary:{$gt: 5000}}).toArray()
db.jobs.find({salary:{$gte: 70000}}).toArray()
db.jobs.find({salary:{$lt: 70000}}).toArray()
db.jobs.find({salary:{$lte: 70000}}).toArray()
db.jobs.find({salary:{$lte: 70000, $gte: 50000}}).toArray()


db.jobs.find({
    $and: [
        {location: 'Dhaka'},
        {salary: {$gte: 55000}}
        ]
})

db.jobs.find({
    $or: [
        {isRemote: true},
        {salary: {$gt: 70000}}
        ]
})

db.jobs.find({
    $nor: [
        {isRemote: true},
        {salary: {$gt: 70000}}
        ]
})

db.jobs.find({
        salary:{$not: {$lt: 70000}}
})




db.jobs.insertOne({
  title: "Unpaid and Intern",
  company: "StartupXYZ",
  location: "Dhaka",
  experience: 2
})


db.jobs.find({
    salary: {$exists: false}
})

db.jobs.find({
    salary: {$type: 'number'}
})

db.jobs.find({
    skills: {$type: 'array'}
})




db.jobs.find({
    skills: {$in: ['Python', 'JavaScript']}
})

db.jobs.find({
    skills: {$nin: ['Python', 'JavaScript', "SQL"]}
})

db.jobs.find({
    skills: {$all: ['Python', 'SQL']}
})

db.jobs.find({
    skills: {$size: 3}
})



db.jobs.updateOne(
    {title: "Software Engineer", company: "TechCorp Bangladesh"},
    {$set: {salary: 9006055555555555000, isRemote: false}}
)
    
    
    
db.jobs.updateOne(
    {title: "Software Engineer", company: "TechCorp Bangladesh"},
    {$inc: {applicants: 6}}
)
    
    
db.jobs.updateOne(
    {title: "Software Engineer", company: "TechCorp Bangladesh"},
    {$push: {skills: 'Push Skills'}}
)


db.jobs.updateOne(
    {title: "Software Engineer", company: "TechCorp Bangladesh"},
    {$push: {skills: { $each: ["TypeScript", "GraphQL"] }}}
)


db.jobs.updateOne(
    {title: "Software Engineer", company: "TechCorp Bangladesh"},
    {$pull: {skills: 'SQA'}}
)
    
    
    db.jobs.find()


// Projection
db.jobs.find(
    {},
    {title: 1, company:1, salary: 1, _id: 0}
    )


// sorting
db.jobs.find(
    {}, {title: 1, company:1, salary: 1, _id: 0}
    ).sort({ salary:-1 })


db.jobs.aggregate([
    {$match: {status: 'active'}}
    ])
    
db.jobs.aggregate([
    {
        $group: { _id: "$location",
            totalJobs: {$sum: 1},
            abgSalary: {$avg: "$salary"}
        }
    }
    ])



    


