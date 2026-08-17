import students from "./data/data";
import Counter from "./components/index.jsx";
function App() {

  return (
    // <table border="1">
    //   <thead>
    //     <th>Name</th>
    //     <th>Course</th>
    //     <th>Marks</th>
    //     <th>Attendance</th>
    //     <th>Final Status</th>
    //   </thead>

    //   <tbody>
    //     {students.map((student) => {
    //       let status;

    //       if (student.marks > 50 && student.attendance > 60) {
    //         status = "Pass";
    //       } else if (student.marks > 50 && student.attendance < 60) {
    //         status = "Attendance Shortage";
    //       } else {
    //         status = "Fail";
    //       }

    //       return (
    //         <tr key={student.id}>
    //           <td>{student.name}</td>
    //           <td>{student.course}</td>
    //           <td>{student.marks}</td>
    //           <td>{student.attendance}</td>
    //           <td>{status}</td>
    //         </tr>
    //       );
    //     })}
    //   </tbody>

    // </table>


    <>
      <Counter/>
    </>
  );
}

export default App;
