package StudentController;

import java.util.Scanner;

import StudentModel.StudentModel;
import StudentServiceIMPL.StudentServiceIMPL;

public class StudentController {
	Scanner sc = new Scanner(System.in);
	StudentServiceIMPL service = new StudentServiceIMPL();

	public void createStudent() {

		System.out.println("Enter Student Id : ");
		int id = sc.nextInt();
		System.out.println("Enter Student Name : ");
		String name = sc.next();
		System.out.println("Enter Student Roller No : ");
		String rollNo = sc.next();
		System.out.println("Enter Student Department : ");
		String dept = sc.next();
		StudentModel student = new StudentModel(id, name, rollNo, dept);

		StudentModel saved = service.createStudent(student);
		System.out.println("Student Created " + saved);
	}

	public void findStudent() {

		System.out.println("Enter Id : ");
		int displayId = sc.nextInt();
		StudentModel student = service.findByStudent(displayId);
		System.out.println("Get Student :" + student);

	}

	public void findAllStudents() {
		System.out.println("Student List : " + service.findAll());

	}

	public void updateStudent() {
		System.out.println("Enter Student Id :");
		int sdtId = sc.nextInt();
		System.out.println("Enter New Roll No : ");
		String newRollNo = sc.next();
		System.out.println("Enter New Name : ");
		String newName = sc.next();
		System.out.println("Enter New Department : ");
		String newDept = sc.next();
		StudentModel student = new StudentModel(sdtId, newRollNo, newName, newDept);
		StudentModel update = service.updateStudent(student);

		System.out.println("Student Updated Sucessfully " + update);

	}

	public void deleteStudent() {
		// TODO Auto-generated method stub
		System.out.println("Enter Student Id to Delete : ");
		int deleteId = sc.nextInt();
		StudentModel delete = service.deleteStudent(deleteId);
		System.out.println("Student Got deleted Suessfully " + delete);

	}

}
