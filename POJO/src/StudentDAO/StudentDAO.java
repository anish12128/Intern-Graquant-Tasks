package StudentDAO;

import java.util.HashMap;

import StudentModel.StudentModel;

public class StudentDAO {
	HashMap<Integer, StudentModel> studentMap = new HashMap<>();

	public StudentModel createStudent(StudentModel student) {
		// TODO Auto-generated method stub
		studentMap.put(student.getId(), student);
		return student;
	}

	public StudentModel deleteStudent(int deleteId) {
		// TODO Auto-generated method stub

		return studentMap.remove(deleteId);
	}

	public StudentModel displayId(int displayId) {
		// TODO Auto-generated method stub
		return studentMap.get(displayId);
	}

	public StudentModel updateStudent(StudentModel student) {
		// TODO Auto-generated method stub
		studentMap.replace(student.getId(), student);
		return student;
	}

	public HashMap<Integer, StudentModel> findAll() {
		// TODO Auto-generated method stub
		return studentMap;
	}

}
