import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { useDispatch } from "react-redux";

import { auth } from "../../config/firebase";
import api from "../../config/axios";

import { setUser, setLoading, logout } from "../../redux-slice/auth/authSlice";

function AuthListener({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    let isActive = true;

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      dispatch(setLoading(true));

      try {
        if (!firebaseUser) {
          if (isActive) dispatch(logout());
          return;
        }

        const idToken = await firebaseUser.getIdToken();

        const response = await api.post("/auth/google", {
          id_token: idToken,
        });

        if (isActive) {
          dispatch(setUser(response.data));
        }
      } catch (error) {
        console.error("Authentication synchronization failed:", error);

        if (isActive) dispatch(logout());
      }
    });

    return () => {
      isActive = false;
      unsubscribe();
    };
  }, [dispatch]);

  return children;
}

export default AuthListener;
