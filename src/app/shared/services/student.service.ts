import { Injectable } from '@angular/core';
import { IRes, Istudent } from '../models/student';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
stdArr : Array<Istudent> =[
  {
    fname: 'Aarav',
    lname: 'Sharma',
    email: 'aarav.sharma@gmail.com',
    contact: 9876543210,
    stdId: '201',
    isActive: true
  },
  {
    fname: 'Priya',
    lname: 'Patil',
    email: 'priya.patil@gmail.com',
    contact: 8765432109,
    stdId: '202',
    isActive: false
  },
  {
    fname: 'Rohan',
    lname: 'Verma',
    email: 'rohan.verma@gmail.com',
    contact: 7654321098,
    stdId: '203',
    isActive: true
  },
  {
    fname: 'Sneha',
    lname: 'Joshi',
    email: 'sneha.joshi@gmail.com',
    contact: 6543210987,
    stdId: '204',
    isActive: true
  },
  {
    fname: 'Karan',
    lname: 'Mehta',
    email: 'karan.mehta@gmail.com',
    contact: 5432109876,
    stdId: '205',
    isActive: false
  },
  {
    fname: 'Neha',
    lname: 'Kulkarni',
    email: 'neha.kulkarni@gmail.com',
    contact: 4321098765,
    stdId: '206',
    isActive: true
  },
  {
    fname: 'Aditya',
    lname: 'Singh',
    email: 'aditya.singh@gmail.com',
    contact: 3210987654,
    stdId: '207',
    isActive: false
  },
  {
    fname: 'Pooja',
    lname: 'Gupta',
    email: 'pooja.gupta@gmail.com',
    contact: 2109876543,
    stdId: '208',
    isActive: true
  }
]

private editStdSub$ : Subject<Istudent> = new Subject()
editStdObs$ : Observable<Istudent> = this.editStdSub$.asObservable()
  constructor() { }


createStudent(student : Istudent) : Observable<IRes<Istudent>> {
  this.stdArr.push(student)
  return of({
    msg : `The Student with id ${student.stdId} added successfully !!!`,
    data : student

  })
}

  emitEditStd(std : Istudent){
    this.editStdSub$.next(std)
  }
  
  fetchStudents() : Observable<Istudent[]> {
    return of(this.stdArr)
  }
 
  updateStudent(updatedStd : Istudent){
    let GET_INDEX = this.stdArr.findIndex(s => s.stdId === updatedStd.stdId)
    this.stdArr[GET_INDEX] = updatedStd
    return of({
      msg : `The Student with id ${updatedStd.stdId} is updated successfully !!!`,
      data : updatedStd
    })

  }


  removeStd(id:string): Observable<IRes<Istudent>>{
    let GET_INDEX = this.stdArr.findIndex(s => s.stdId === id);
    let removeStd = this.stdArr.splice(GET_INDEX, 1)
    return of ({
      msg : `The student with id ${id} removed successfully !!!`,
      data: removeStd[0]
    })
  }

}

