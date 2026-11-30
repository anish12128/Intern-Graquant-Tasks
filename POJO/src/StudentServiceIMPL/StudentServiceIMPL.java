package StudentServiceIMPL;

import java.util.HashMap;

import StudentDAO.StudentDAO;
import StudentModel.StudentModel;

public class StudentServiceIMPL {
	StudentDAO studentDAO = new StudentDAO();

	public StudentModel createStudent(StudentModel student) {
		// TODO Auto-generated method stub

		return studentDAO.createStudent(student);
	}

	public StudentModel deleteStudent(int deleteId) {
		// TODO Auto-generated method stub
		return studentDAO.deleteStudent(deleteId);
	}

	public StudentModel findByStudent(int displayId) {
		// TODO Auto-generated method stub
		return studentDAO.displayId(displayId);
	}

	public StudentModel updateStudent(StudentModel student) {
		// TODO Auto-generated method stub
		return studentDAO.updateStudent(student);
	}

	public HashMap<Integer, StudentModel> findAll() {
		// TODO Auto-generated method stub

		return studentDAO.findAll();
	}

}
