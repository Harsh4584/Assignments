create database mern_web_db;
use mern_web_db;

create table departments(
	department_id int primary key auto_increment, 
	department_name varchar(50) unique not null,
    location varchar(50) not null);
    
create table users(
	id int primary key auto_increment,
	first_name varchar(50) not null,
    last_name varchar(50) not null,
    email varchar(100) unique not null,
    phone varchar(15) unique,
	city varchar(50) not null,
    role enum('Admin','Staff') default 'Staff',
    is_active boolean default true, 
    department_id int,
    foreign key(department_id) references departments(department_id), 
    create_at timestamp default current_timestamp);
    
insert into departments(department_name,location) values('IT', 'Pune');
insert into departments(department_name,location) values('HR', 'Mumbai');
insert into departments(department_name,location) values('Finance', 'Nashik');
insert into departments(department_name,location) values('Marketing', 'Nagpur');
insert into departments(department_name,location) values('Sales', 'Kolhapur');

insert into users(first_name,last_name,email,phone,city,role,department_id) values('Rahul','Patil','rahul@example.com','9000000001','Pune','Admin',1);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Priya','Sharma','priya@example.com','9000000002','Mumbai','Staff',2);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Amit','Deshmukh','amit@example.com','9000000003','Pune','Staff',1);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Sneha','Joshi','sneha@example.com','9000000004','Nashik','Staff',3);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Rohan','Shinde','rohan@example.com','9000000005','Mumbai','Admin',2);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Neha','Pawar','neha@example.com','9000000006','Pune','Staff',1);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Akash','Kadam','akash@example.com','9000000007','Nagpur','Staff',4);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Pooja','Jadhav','pooja@example.com','9000000008','Kolhapur','Staff',5);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Aditya','More','aditya@example.com','9000000009','Pune','Staff',1);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Sakshi','Kulkarni','sakshi@example.com','9000000010','Mumbai','Admin',2);

select * from users;
select * from departments;

select first_name, last_name, email, phone from users;

select * from users
where city = 'Pune';

select * from users
where role = 'Staff' and is_active = 1 and city = 'Pune';

select * from users
where city = 'Mumbai' or city = 'Nashik';

select * from users 
order by first_name; 

select * from users
order by id desc limit 5;

select u.first_name, u.last_name, d.department_name from users u
join departments d on u.department_id = d.department_id;

select u.first_name, u.last_name, u.email from users u
join departments d on u.department_id = d.department_id
where d.department_name = 'IT';


select u.first_name, u.last_name, d.location from users u
join departments d on u.department_id = d.department_id
where d.location = 'Mumbai';

select u.first_name, u.last_name, d.department_name from users u
join departments d on u.department_id = d.department_id
where u.role = 'Admin';

select u.first_name, u.last_name, u.city, d.department_name from users u
join departments d on u.department_id = d.department_id
where u.city = 'Pune';

select u.first_name, u.last_name, u.email, u.city, u.role, d.department_name from users u
join departments d on u.department_id = d.department_id
order by d.department_name;





    

