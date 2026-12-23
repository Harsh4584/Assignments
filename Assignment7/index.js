const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true
})

async function getAllUsers() {
    try{
        const[rows] = await db.execute("Select * from users")
        return rows
    }    
    catch(err){
        console.log("ERROR: ", err)
    }
}

async function getUserById(user_id) {
    try{
        const sql = "Select * from users where user_id = ?"
        const [rows] = await db.execute(sql, [user_id])
        return rows || null
    }
    catch(err){
        console.log("ERROR: ", err)
    }
}

async function getUserByEmail(email){
    try{
        const sql = "select * from users where email = ?"
        const [rows] = await db.execute(sql, [email])
        return rows || null
    }
    catch(err){
        console.log("ERROR: ", err)
    }
}

async function createUser(name, email, password, phone, designation, role) {
    try {
        const sql = "insert into users(name, email, password, phone, designation, role) values(?, ?, ?, ?, ?, ?)"

        const [inst] = await db.execute(sql, [name, email, password, phone, designation, role])

        console.log("Inserted")
        return inst.insertId
    }
    catch(err) {
        console.log("ERROR: ", err)
    }
}

async function updateUser(user_id, name, phone, designation) {
    const sql = "update users set name = ?, phone = ?, designation = ? where user_id = ?"
    const [updt] = await db.execute(sql, [name, phone, designation, user_id])
    console.log("Updated")
}

async function updateUserStatus(user_id, status) {
    const sql = "update users set status = ? where user_id = ?"
    const [st] = await db.execute(sql, [status, user_id])
    console.log("Updated")
}

async function deleteUser(user_id) {
    const sql = "delete from users where user_id = ?"
    const [dt] = await db.execute(sql, [user_id])
    console.log("Deleted")
    return user_id
    
}

// Course Management
async function getAllCourses(){
    const sql = "select * from courses"
    const [rows] = await db.execute(sql)
    return rows
}

async function getCourseById(course_id){
    const sql = "select * from courses where course_id = ?"
    const [rows] = await db.execute(sql, [course_id])
    return rows
}

async function createCourse(course_id,course_name, description, start_date, end_date, total_planned_hours){
    const sql = "insert into courses(course_id,course_name, description, start_date, end_date, total_planned_hours) values(?,?,?,?,?,?)"
    const [rows] = await db.execute(sql, [course_id,course_name, description,start_date,end_date,total_planned_hours])
    console.log("Inserted")
    return course_id
}

async function updateCourse(course_id,course_name, description, start_date, end_date, total_planned_hours) {
    const sql = "update courses set course_name=?, description=?, start_date=?, end_date=?, total_planned_hours=? where course_id = ?"
    const [updt] = await db.execute(sql, [course_name, description,start_date,end_date,total_planned_hours,course_id])
    console.log("Updated")   
}

async function updateCourseStatus(course_id, status){
    const sql = "update courses set status=? where course_id=?"
    const [updtStatus] = await db.execute(sql, [status ,course_id])
    console.log("Status Updated")
}

async function deleteCourse(course_id){
    const sql = "delete from courses where course_id = ?"
    const del = await db.execute(sql, [course_id])
}

async function getCourseByStatus(status){
    const sql = "select * from courses where status = ?"
    const [sts] = await db.execute(sql, [status])
    return sts
}

// Modules Management

async function getAllModules(){
    const sql = "select * from modules"
    const [rows] = await db.execute(sql)
    return rows
}

async function getModuleById(moduleId){
    const sql = "select * from modules where module_id = ?"
    const [rows] = await db.execute(sql, [moduleId])
    return rows[0] || null
}

async function getModulesByCourse(courseId){
    const sql = "select * from modules where course_id = ?"
    const [rows] = await db.execute(sql, [courseId])
    return rows
}

async function createModule(courseId, moduleName, description, plannedHours){
    const sql = "insert into modules(course_id, module_name, description, planned_hours) values(?,?,?,?)"
    const [inst] = await db.execute(sql, [courseId, moduleName, description, plannedHours])
    console.log("Inserted")
    return inst.insertId
}

async function updateModule(moduleId, moduleName, description, plannedHours){
    const sql = "update modules set module_name=?, description=?, planned_hours=? where module_id=?"
    const [updt] = await db.execute(sql, [moduleName, description, plannedHours, moduleId])
    console.log("Updated")
    return updt.affectedRows
}

async function updateModuleStatus(moduleId, status){
    const sql = "update modules set status=? where module_id=?"
    const [updtStatus] = await db.execute(sql, [status, moduleId])
    console.log("Status Updated")
    return updtStatus.affectedRows
}

async function deleteModule(moduleId){
    const sql = "delete from modules where module_id = ?"
    const [del] = await db.execute(sql, [moduleId])
    console.log("Deleted")
    return del.affectedRows
}

async function main() {
    try{
        const users = await getAllUsers()
        console.log(users)

        const usersId = await getUserById(3)
        console.log(usersId)

        const useremail = await getUserByEmail("rohit@gmail.com")
        console.log(useremail)

        const insertUser =  await createUser('Jay', 'jay@gmail.com', '1234214', '1234567890', 'student', 'student');
        const insertUser1 =  await createUser('May', 'may@gmail.com', '0987', '0973258846537', 'student', 'student');
        console.log(insertUser)

        const updtUser = await updateUser(4, "ajay", "123409887", "student")
        console.log(updtUser)

        const updtStatus = await updateUserStatus(4, 'inactive')
        console.log(updateUserStatus)

        const delUser = await deleteUser(15)
        console.log("Deleted User Id : ", delUser)

        const allCourses = await getAllCourses()
        console.log(allCourses)

        const courseId = await getCourseById(1)
        console.log(courseId)

        const createCrs = await createCourse(9,'Python', 'Data Analyst', '2026-04-01', '2026-12-30', 500.00)
        console.log("Inserted Course: ", createCrs)

        const updtCrs = await updateCourse(1,"Python", "Pythoin Developer", "2026-02-13", "2026-09-16", 600)
        console.log(updtCrs)

        const updtSts = await updateCourseStatus(1, "upcoming")
        console.log(updtSts)

        const delCourse = await deleteCourse(1)
        console.log(delCourse)

        const courseSts = await getCourseByStatus("ongoing")
        console.log(courseSts)

        const allModules = await getAllModules()
        console.log(allModules)

        const moduleId = await getModuleById(1)
        console.log(moduleId)

        const courseModules = await getModulesByCourse(1)
        console.log(courseModules)

        const createMod = await createModule(1, "Node JS", "Introduction to Node JS", 40)
        console.log("Inserted Module: ", createMod)

        const updtMod = await updateModule(1, "Express JS", "Introduction to Express JS", 50)
        console.log(updtMod)

        const updtModSts = await updateModuleStatus(1, "in_progress")
        console.log(updtModSts)

        const delMod = await deleteModule(1)
        console.log(delMod)
    }
    catch(err){
        console.log("ERROR: ", err)
    }
    finally {
        await db.end()
    }
}

main()



