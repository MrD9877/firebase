"use client";
import React, { useEffect } from "react";
import { isSignInWithEmailLink, sendPasswordResetEmail, signInWithEmailLink, updateProfile } from "firebase/auth";
import { auth } from "../utility/firebase";

export default function Page() {
  useEffect(() => {
    const email = window.localStorage.getItem("emailForSignIn");

    if (isSignInWithEmailLink(auth, window.location.href) && email) {
      signInWithEmailLink(auth, email, window.location.href)
        .then((result) => {
          console.log("User signed in:", result.user);
        })
        .catch(console.error);
    }
  }, []);
  async function update() {
    if (auth && auth.currentUser) await updateProfile(auth.currentUser, { displayName: "dhuruv" });
  }
  async function sendEmail() {
    if (auth && auth.currentUser && auth.currentUser.email) await sendPasswordResetEmail(auth, auth.currentUser.email);
  }

  return (
    <div>
      {/* <button onClick={update}>Update</button> */}
      <button onClick={sendEmail}>Update</button>
      {auth.currentUser?.email}
      {auth.currentUser?.displayName}
      {auth.currentUser?.displayName}
      {auth.currentUser?.uid}
    </div>
  );
}
