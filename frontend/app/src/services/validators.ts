import validator from 'validator'


export const emailOrPhoneValidator = (value: string) => {
    return validator.isEmail(value) || validator.isMobilePhone(value)
}