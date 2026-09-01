import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const Login = () => {
    const { setShowLogin, axios, setToken, navigate } = useAppContext();

    // States: "login" | "register" | "forgot_email" | "forgot_otp"
    const [state, setState] = useState("login");
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    // Standard Login / Register
    const onSubmitHandler = async (event) => {
        try {
            event.preventDefault();
            setIsLoading(true);
            const payload = state === "register"
                ? { name, email, password, phone }
                : { email, password };
            const { data } = await axios.post(`/api/user/${state}`, payload);

            if (data.success) {
                localStorage.setItem('token', data.token);
                axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
                setToken(data.token);
                toast.success(state === "login" ? "Signed in successfully!" : "Account created successfully!");
                setShowLogin(false);
                navigate('/');
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    // Step 1: Send OTP to Email
    const onSendOtpHandler = async (event) => {
        try {
            event.preventDefault();
            if (!email) {
                toast.error("Please enter your registered email address");
                return;
            }
            setIsLoading(true);
            const { data } = await axios.post('/api/user/forgot-password', { email });

            if (data.success) {
                toast.success(data.message);
                setState("forgot_otp");
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    // Step 2: Reset Password with OTP
    const onResetPasswordHandler = async (event) => {
        try {
            event.preventDefault();
            if (!otp || otp.length !== 6) {
                toast.error("Please enter the 6-digit verification code");
                return;
            }
            if (!newPassword || newPassword.length < 8) {
                toast.error("New password must be at least 8 characters");
                return;
            }
            setIsLoading(true);
            const { data } = await axios.post('/api/user/reset-password', {
                email,
                otp,
                newPassword
            });

            if (data.success) {
                localStorage.setItem('token', data.token);
                axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
                setToken(data.token);
                toast.success(data.message);
                setShowLogin(false);
                navigate('/');
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div
            onClick={() => setShowLogin(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden"
            >
                {/* Header */}
                <div className="bg-gradient-to-br from-primary/10 via-white to-white px-7 pt-8 pb-5 border-b border-slate-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">
                                {state === "login"
                                    ? "Sign in to GoRido"
                                    : state === "register"
                                    ? "Create your account"
                                    : state === "forgot_email"
                                    ? "Reset your password"
                                    : "Enter verification code"}
                            </h2>
                            <p className="text-xs text-slate-500 mt-1 font-normal">
                                {state === "login"
                                    ? "Access your bookings and ride history"
                                    : state === "register"
                                    ? "Book faster with saved details"
                                    : state === "forgot_email"
                                    ? "We'll send a 6-digit OTP to your email"
                                    : `Enter the 6-digit code sent to ${email}`}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setShowLogin(false)}
                            className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition cursor-pointer text-lg leading-none"
                        >
                            ×
                        </button>
                    </div>
                </div>

                {/* Form: Login / Register */}
                {(state === "login" || state === "register") && (
                    <form onSubmit={onSubmitHandler} className="px-7 py-6 space-y-4">
                        {state === "register" && (
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                    Full Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g. Rahul Sharma"
                                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition placeholder:text-slate-400 bg-slate-50/60"
                                />
                            </div>
                        )}

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                Email Address <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="e.g. rahul@gmail.com"
                                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition placeholder:text-slate-400 bg-slate-50/60"
                            />
                        </div>

                        {state === "register" && (
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                    Mobile Number <span className="text-red-500">*</span>
                                    <span className="text-slate-400 font-normal ml-1">(for SMS & driver updates)</span>
                                </label>
                                <input
                                    type="tel"
                                    required
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="e.g. 9876543210"
                                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition placeholder:text-slate-400 bg-slate-50/60"
                                />
                            </div>
                        )}

                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label className="block text-xs font-semibold text-slate-700">
                                    Password <span className="text-red-500">*</span>
                                </label>
                                {state === "login" && (
                                    <span
                                        onClick={() => setState("forgot_email")}
                                        className="text-xs text-primary font-medium cursor-pointer hover:underline"
                                    >
                                        Forgot password?
                                    </span>
                                )}
                            </div>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition placeholder:text-slate-400 bg-slate-50/60"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 bg-primary hover:bg-primary-dull text-white text-sm font-semibold rounded-xl shadow-sm transition active:scale-[0.99] disabled:opacity-60 cursor-pointer mt-1"
                        >
                            {isLoading
                                ? (state === "login" ? "Signing in..." : "Creating account...")
                                : (state === "login" ? "Sign In →" : "Create Account →")}
                        </button>

                        <p className="text-center text-xs text-slate-500 pt-1">
                            {state === "register" ? (
                                <>
                                    Already have an account?{" "}
                                    <span
                                        onClick={() => setState("login")}
                                        className="text-primary font-semibold cursor-pointer hover:underline"
                                    >
                                        Sign in
                                    </span>
                                </>
                            ) : (
                                <>
                                    Don't have an account?{" "}
                                    <span
                                        onClick={() => setState("register")}
                                        className="text-primary font-semibold cursor-pointer hover:underline"
                                    >
                                        Create one free
                                    </span>
                                </>
                            )}
                        </p>
                    </form>
                )}

                {/* Form: Forgot Password - Step 1 Email */}
                {state === "forgot_email" && (
                    <form onSubmit={onSendOtpHandler} className="px-7 py-6 space-y-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                Registered Email Address <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="e.g. rahul@gmail.com"
                                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition placeholder:text-slate-400 bg-slate-50/60"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 bg-primary hover:bg-primary-dull text-white text-sm font-semibold rounded-xl shadow-sm transition active:scale-[0.99] disabled:opacity-60 cursor-pointer mt-1"
                        >
                            {isLoading ? "Sending verification code..." : "Send Verification OTP →"}
                        </button>

                        <p className="text-center text-xs text-slate-500 pt-1">
                            Remember your password?{" "}
                            <span
                                onClick={() => setState("login")}
                                className="text-primary font-semibold cursor-pointer hover:underline"
                            >
                                Back to Sign In
                            </span>
                        </p>
                    </form>
                )}

                {/* Form: Forgot Password - Step 2 OTP & New Password */}
                {state === "forgot_otp" && (
                    <form onSubmit={onResetPasswordHandler} className="px-7 py-6 space-y-4">
                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label className="block text-xs font-semibold text-slate-700">
                                    6-Digit Verification Code <span className="text-red-500">*</span>
                                </label>
                                <span
                                    onClick={onSendOtpHandler}
                                    className="text-xs text-primary font-medium cursor-pointer hover:underline"
                                >
                                    Resend Code
                                </span>
                            </div>
                            <input
                                type="text"
                                required
                                maxLength={6}
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                                placeholder="e.g. 481920"
                                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-center tracking-[6px] font-bold text-base text-slate-800 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition bg-slate-50/60"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                Set New Password <span className="text-red-500">*</span>
                                <span className="text-slate-400 font-normal ml-1">(min 8 characters)</span>
                            </label>
                            <input
                                type="password"
                                required
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder="Enter your new password"
                                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition placeholder:text-slate-400 bg-slate-50/60"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 bg-primary hover:bg-primary-dull text-white text-sm font-semibold rounded-xl shadow-sm transition active:scale-[0.99] disabled:opacity-60 cursor-pointer mt-1"
                        >
                            {isLoading ? "Verifying & resetting..." : "Reset Password & Sign In →"}
                        </button>

                        <p className="text-center text-xs text-slate-500 pt-1">
                            <span
                                onClick={() => setState("forgot_email")}
                                className="text-slate-600 hover:text-primary cursor-pointer hover:underline"
                            >
                                ← Change email address
                            </span>
                        </p>
                    </form>
                )}

                {/* Footer */}
                <div className="px-7 pb-6 text-center">
                    <p className="text-[11px] text-slate-400 font-normal">
                        By continuing, you agree to GoRido's{" "}
                        <span className="text-primary cursor-pointer hover:underline">Terms of Service</span>
                        {" "}and{" "}
                        <span className="text-primary cursor-pointer hover:underline">Privacy Policy</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
