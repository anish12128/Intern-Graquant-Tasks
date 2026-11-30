package StudentModel;

public class StudentModel {

	private int id;
	private String name;
	private String rollNumber;
	private String dept;

	public StudentModel(int id, String name, String rollNo, String dept) {
		// TODO Auto-generated constructor stub
		this.id = id;
		this.name = name;
		this.rollNumber = rollNo;
		this.dept = dept;
	}

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getRollNumber() {
		return rollNumber;
	}

	public void setRollNumber(String rollNumber) {
		this.rollNumber = rollNumber;
	}

	public String getDept() {
		return dept;
	}

	public void setDept(String dept) {
		this.dept = dept;
	}

	public String toString() {
		return "[ID = " + id + ", Roll No = " + rollNumber + ", Name = " + name + ", Department = " + dept+" ]";

	}

}
