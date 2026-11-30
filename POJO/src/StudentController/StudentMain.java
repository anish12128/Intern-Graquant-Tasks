package StudentController;

import java.util.Scanner;

public class StudentMain {

	public static void main(String[] args) {

		StudentController controller = new StudentController();
		while (true) {
			System.out.println("Student Database");
			System.out.println("1. Create Student");
			System.out.println("2. Find Student");
			System.out.println("3. Find Student All");
			System.out.println("4. Update Student");
			System.out.println("5. Delete Student");
			System.out.println("6. Exit");

			Scanner sc = new Scanner(System.in);
			int num = sc.nextInt();
			switch (num) {

			case 1: {
				controller.createStudent();
				break;
			}
			case 2: {
				controller.findStudent();
				break;
			}
			case 3: {
				controller.findAllStudents();
				break;
			}
			case 4: {
				controller.updateStudent();
				break;
			}

			case 5: {
				controller.deleteStudent();
				break;
			}
			case 6: {
				System.out.println("Program Close");
				sc.close();
				break;
			}
			default: {
				System.out.println("Invalid Operation ! ");
			}
			}
		}

	}

}
