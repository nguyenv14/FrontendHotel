import { REGEX_EMAIL } from './constants'

export const validateEmail = (email: string) => REGEX_EMAIL.test(email)

export const validatePassword = (pw: string) => pw.length >= 6
export const validateRequired = (value: string) => value.trim().length > 0