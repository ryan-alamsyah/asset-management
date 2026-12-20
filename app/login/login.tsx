"use client";

import * as React from "react";
import {
  OutlinedInput,
  InputAdornment,
  FormControl,
  InputLabel,
  IconButton,
  TextField,
  AlertColor,
} from "@mui/material";
import Image from "next/image";
import {
  BarChart,
  DriveFileMove,
  History,
  LineAxis,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import { createClient } from "../utils/supabase/client";
import { useRouter } from "next/navigation";
import Toast from "../components/ui/Alert";
import WalletIcon from "@mui/icons-material/Wallet";
import "../globals.css";
import { LoadingPage } from "../components/ui/Loading";
import AnimatedBackground from "../components/ui/AnimateBackground";
import { loginAction } from "./action";

const LoginForm = () => {
  const outlinedPasswordId = React.useId();
  const router = useRouter();

  const [showPassword, setShowPassword] = React.useState(false);
  const [userName, setUserName] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [notification, setNotification] = React.useState({
    open: false,
    message: "",
    severity: "success" as AlertColor,
  });

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const showToast = (message: string, severity: AlertColor = "success") => {
    setNotification({ open: true, message, severity });
  };

  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
  };

  const handleLogin = async () => {
   

    try {
      setIsSubmitting(true);
      {/* 

     const result = await loginAction({
        userName: userName, 
        password: password,
      })
      

      if (result?.error) {
        showToast("Incorrect username or password", "error");
        return;
      }
*/}

        const supabase = createClient();

        const { error } = await supabase.auth.signInWithPassword({
          email: userName,
          password
        })

        if (error) throw error
        const {data : {user}} = await  supabase.auth.getUser()
        
        if (user) {
showToast("Welcome back! Preparing your workspace...", "success");



      router.push("/all-assets");
    
      }
        
    } catch (error) {
      console.log(error);
      showToast("Incorrect username or password", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Toast
        {...notification}
        onClose={() => setNotification({ ...notification, open: false })}
      />

      <div className="bg-slate-50">
        
        <div className="h-screen w-full flex  justify-center items-center  ">
          <div className="flex lg:justify-items-start  md:w-2xl ">
            <div className=" md:block hidden  h-68 focus-in-expand   ">
              <div className="flex flex-col gap-8 justify-center  ">
                <div>
                  <div className="flex">
                  <p className="text-slate-900 text-4xl font-bold">
                    Track Smarter,
                  </p>
                  <p className="text-emerald-700 text-4xl font-bold"> Manage Better.</p>
                  </div>
                  <p className="text-xs text-slate-400"> A smarter way to track, monitor, and manage your company assets.</p>
                </div>

                <div className="text-slate-500 flex flex-col  gap-2">
                  

                  <span className="flex gap-2">
                    <History className="text-slate-100" />
                    <p>Complete Asset History</p>
                  </span>

                  <span className="flex gap-2">
                    <BarChart className="text-slate-100" />
                    <p>Real-Time Asset Tracking</p>
                  </span>

                  <span className="flex gap-2">
                    <LineAxis className="text-slate-100" />
                    <p>Asset Analytics Dashboard</p>
                  </span>

                  <span className="flex gap-2">
                    <DriveFileMove className="text-slate-100" />
                    <p>End-to-End Asset Management</p>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8   w-96 rounded-2xl shadow-2xl  backdrop-blur-lg focus-in-expand transition-all">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleLogin();
              }}
            >
              <div className="mb-4">
                <div className="mb-4">
                  <div className="flex gap-2 items-center">
                    <WalletIcon sx={{ fontSize: 42, color: "royalslate" }} />
                    <span className="flex">
                      <p className="text-slate-100 font-bold text-2xl">Asset</p>
                      <p className="text-emerald-500 font-bold text-2xl">Track</p>
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm italic">
                    Smarter Billing, Faster Collection.
                  </p>
                </div>
                <h1 className="text-2xl font-bold text-slate-500">
                  Welcome back!
                </h1>
              </div>

              <div className="flex flex-col gap-4">
                <TextField
                  label="Email"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  fullWidth
                  slotProps={{
                    inputLabel: {
                      shrink: true,
                     
                    },
                  }}
                 sx={{
                  borderColor: "green"
                 }}
                />
                <FormControl variant="outlined">
                  <InputLabel htmlFor={`${outlinedPasswordId}-input`}>
                    Password
                  </InputLabel>
                  <OutlinedInput
                    id={`${outlinedPasswordId}-input`}
                    type={showPassword ? "text" : "password"}
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton

                          aria-label={
                            showPassword
                              ? "hide the password"
                              : "display the password"
                          }
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          onMouseUp={handleMouseUpPassword}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    }
                 
                    label="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#116edd', // Warna background utama
                       borderColor: "#116edd",
                        '&:hover': {
                         backgroundColor: '#116edd', // Warna saat di-hover (opsional)
                        },
                        '&.Mui-focused': {
                          backgroundColor: '#116edd', // Warna saat diklik/fokus (opsional)
                         
                        }, 
                        
                      },
                  
                     
                    }}
                  />
                </FormControl>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`flex items-center justify-center gap-2 px-4 py-2 rounded text-white  ${isSubmitting
                      ? "bg-gray-400 "
                      : "bg-blue-900  cursor-pointer"
                    } `}
                >
                  {isSubmitting && (
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  )}
                  {isSubmitting ? "Loading..." : "Login"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginForm;
