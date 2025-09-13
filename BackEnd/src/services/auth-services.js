import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import Auth from '../models/auth-model.js';
import OTP from '../models/otp-model.js';
import { sendVerificationEmail, sendOtpToEmail } from '../utils/email.js';

export const registerUserService = async ({ email, password, userType, authProvider }) => {
  console.log('Registering user with email:', email);
  const existingAuth = await Auth.findOne({ email });
  console.log('Existing auth found:', existingAuth);

  if (existingAuth) {
    // If email is already verified, don't allow re-registration
    if (existingAuth.isEmailVerified) {
      console.log('Email already verified, throwing error');
      throw {
        status: 409,
        message: 'An account with this email already exists.',
      };
    }
    
    // If not verified, delete the old record and allow re-registration
    console.log('Deleting unverified account and allowing re-registration');
    await Auth.deleteOne({ _id: existingAuth._id });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newAuth = new Auth({ email, password: hashedPassword, userType, authProvider, isEmailVerified: true });
  await newAuth.save();

  const token = jwt.sign({ id: newAuth._id, email: newAuth.email }, process.env.SECRET, {
    expiresIn: '15m',
  });

  // Skip email verification for testing
  console.log('Account created successfully. Email verification skipped for testing.');
  return { email, token };
};

export const loginUserService = async ({ email, password }) => {
  const auth = await Auth.findOne({ email });
  if (!auth) throw { status: 404, message: 'User not found' };
  const isPasswordValid = await bcrypt.compare(password, auth.password);
  if (!isPasswordValid) throw { status: 401, message: 'Incorrect password' };
  if (!auth.isEmailVerified) throw { status: 401, message: 'Please verify your email' };

  const token = jwt.sign({ id: auth._id, email: auth.email }, process.env.SECRET, {
    expiresIn: '30d',
  });

  return { auth, token };
};

export const verifyEmailService = async (token) => {
  const { email, id } = jwt.verify(token, process.env.SECRET);
  const auth = await Auth.findOne({ email });

  if (!auth.isEmailVerified) {
    auth.isEmailVerified = true;
    await auth.save();
    return 'verified';
  } else {
    return 'alreadyVerified';
  }
};

export const resetPasswordService = async (token, oldPassword, newPassword) => {
  const { email } = jwt.verify(token, process.env.SECRET);
  const auth = await Auth.findOne({ email });

  const isOldPasswordValid = await bcrypt.compare(oldPassword, auth.password);
  if (!isOldPasswordValid) throw { status: 403, message: 'Password is incorrect' };
  
  const isSamePassword = await bcrypt.compare(newPassword, auth.password);
  if (isSamePassword) throw { status: 403, message: 'Password cannot be same' };

  auth.password = await bcrypt.hash(newPassword, 10);
  await auth.save();
};

export const sendOtpService = async (email) => {
  const auth = await Auth.findOne({ email });
  if (!auth) throw { status: 404, message: 'Email not registered' };

  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  await OTP.deleteMany({ email });
  await new OTP({ email, otp: otpCode }).save();

  await sendOtpToEmail({ email, otp: otpCode });
};

export const verifyOtpResetPasswordService = async ({ email, otp, newPassword }) => {
  const otpDoc = await OTP.findOne({ email, otp });
  if (!otpDoc) throw { status: 400, message: 'Invalid or expired OTP' };

  const auth = await Auth.findOne({ email });
  if (!auth) throw { status: 404, message: 'User not found' };
  
  const isSamePassword = await bcrypt.compare(newPassword, auth.password);
  if (isSamePassword) throw { status: 400, message: "Password couldn't be same" };

  auth.password = await bcrypt.hash(newPassword, 10);
  await auth.save();
  await OTP.deleteMany({ email });
};