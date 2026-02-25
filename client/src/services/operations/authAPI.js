import { setLoading, setUser, setToken } from "../../slices/auth/authSlice";


export const sendOtp = (email, navigate) => async (dispatch) => {
  try {
    dispatch(setLoading(true));

    // API CALL (later)
    // await api.sendOtp(email);

    toast.success("OTP sent successfully");

    navigate("/verify-otp", {
      state: {
        purpose: "signup",
        email,
      },
    });

  } catch (error) {
    toast.error("Failed to send OTP");
  } finally {
    dispatch(setLoading(false));
  }
};

export const forgotPassword = (email, navigate) => {
  return async (dispatch) => {
    try {
      dispatch(setLoading(true))

      // 🔹 API CALL (later)
      // await api.sendResetOtp(email)

      toast.success("OTP sent to your email")

      navigate("/verify-otp", {
        state: {
          purpose: "reset",
          email,
        },
      })
    } catch (error) {
      toast.error("Failed to send OTP")
    } finally {
      dispatch(setLoading(false))
    }
  }
}

export const resetPassword = (email, password, navigate) => {
  return async (dispatch) => {
    try {
      dispatch(setLoading(true))

      // 🔹 API CALL
      // await api.resetPassword({ email, password })

      toast.success("Password reset successful")

      navigate("/login")
    } catch (error) {
      toast.error("Failed to reset password")
    } finally {
      dispatch(setLoading(false))
    }
  }
}

export const verifyOtp = (otp,email,purpose,navigate) => {
    return async(dispatch,getState) => {
        dispatch(setLoading(true));
        try{
            console.log("Verifying OTP:",otp,purpose);
            if(purpose === 'signup'){
                const signupData = getState().auth.signupData;
                // backend: create user
                console.log("Creating account:", signupData);

                toast.success("Account creayed successfully");
                navigate('/login');
            }
            if(purpose === "reset-password"){
                toast.success("OTP Verified");
                navigate("/reset-password", {state: {email}});
            }
        } catch(error){
            toast.error("Invalid OTP");
        }
        dispatch(setLoading(false));
    }
}

export const signUp= (formData, navigate) => {
    return async (dispatch) => {
        dispatch(setLoading(true));
        try{
            dispatch(setSignupData(formData));
            dispatch(sendOtp(formData.email, navigate, "signup"));
        } catch(error){
            toast.error("signup Failed");
        }
        dispatch(setLoading(false));
    }
}

export const login = (email,password, navigate) => {
    return async (dispatch) => {
        dispatch(setLoading(true));
        try{
            //backend call
            const fakeToken = "jwt_token";

            localStorage.setitem("token",fakeToken);
            dispatch(setToken(fakeToken));
            dispatch(setUser({email}));

            toast.success("Logged in successfully");
            navigate("/dashboard");
        } catch(error){
            toast.error("Login Failed");
        }
        dispatch(setLoading(false));
    }
}

export const fetchUserProfile = () => {
  return async (dispatch) => {
    dispatch(setLoading(true));
    try{
      //backend call
      const fakeUser = {
        email: "user@example.com",
        firstName: "Grimsi", 
      };

      dispatch(setUser(fakeUser));
    } catch(error){
      toast.error(error.message);
    }
    dispatch(setLoading(false));
  }
}