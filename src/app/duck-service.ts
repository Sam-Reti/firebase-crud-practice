import { Injectable, inject } from '@angular/core';
import { Firestore, collectionData } from '@angular/fire/firestore';
import { collection, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { from, Observable } from 'rxjs';

export interface IUser {
  name: string;
}

export interface IUserWithId extends IUser {
  id: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private firestore = inject(Firestore);
  private usersRef = collection(this.firestore, 'users');

  getUsers$(): Observable<IUserWithId[]> {
    return collectionData(this.usersRef, { idField: 'id' }) as Observable<IUserWithId[]>;
  }

  addUser(user: IUser) {
    return from(addDoc(this.usersRef, { name: user.name }));
  }

  deleteUser(id: string) {
    return from(deleteDoc(doc(this.firestore, `users/${id}`)));
  }
}
