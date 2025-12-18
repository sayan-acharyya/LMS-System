
import { Skeleton } from "@/components/ui/skeleton";
import { initialSignInFormData, initialSignUpFormData } from "@/config";
import { checkAuthService, loginService, registerService } from "@/services";
import { createContext, useEffect, useState } from "react";
export const AuthContext = createContext(null);
import { toast } from "sonner";
export default function AuthProvider({ children }) {

    const [signInFormData, setSignInFormData] = useState(initialSignInFormData);
    const [signUpFormData, setSignUpFormData] = useState(initialSignUpFormData);
    const [auth, setAuth] = useState({
        authenticate: false,
        user: null,
    });
    const [loading, setLoading] = useState(true);



    async function handleRegisterUser(event) {
        event.preventDefault();
        try {
            const data = await registerService(signUpFormData);

            if (data.success) {
                toast.success("Registration successful 🎉");
            } else {
                toast.error(data.message || "Registration failed ❌");
            }
        } catch (error) {
            toast.error("Something went wrong during registration ❌");
        }
    }

    async function handleLoginUser(event) {
        event.preventDefault();
        try {
            const data = await loginService(signInFormData);

            if (data.success) {
                sessionStorage.setItem(
                    "accessToken",
                    JSON.stringify(data.data.accessToken)
                );

                setAuth({
                    authenticate: true,
                    user: data.data.user,
                });

                toast.success(`Welcome back, ${data.data.user.userName}! 👋`);
            } else {
                setAuth({
                    authenticate: false,
                    user: null,
                });

                toast.error(data.message || "Invalid credentials ❌");
            }
        } catch (error) {
            setAuth({
                authenticate: false,
                user: null,
            });

            toast.error("Something went wrong while logging in ❌");
        }
    }


    //check auth user

    async function checkAuthUser() {
        try {
            const data = await checkAuthService();
            if (data.success) {
                setAuth({
                    authenticate: true,
                    user: data.data.user,
                });
                setLoading(false);
            } else {
                setAuth({
                    authenticate: false,
                    user: null,
                });
                setLoading(false);
            }
        } catch (error) {
            console.log(error);
            if (!error?.response?.data?.success) {
                setAuth({
                    authenticate: false,
                    user: null,
                });
                setLoading(false);
            }
        }
    }

    function resetCredentials() {
        setAuth({
            authenticate: false,
            user: null,
        });
    }

    useEffect(() => {
        checkAuthUser();
    }, []);

    console.log(auth, "gf");

    return <AuthContext.Provider value={{
        signInFormData,
        setSignInFormData,
        signUpFormData,
        setSignUpFormData,
        handleRegisterUser,
        handleLoginUser,
        auth,
        resetCredentials,
    }}>
        {loading ? <Skeleton /> : children}
    </AuthContext.Provider>
}

