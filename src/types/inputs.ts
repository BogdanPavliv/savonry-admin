import { FieldErrors, FieldErrorsImpl, UseFormRegister } from 'react-hook-form';

export interface IInputs {
  username: string
  email: string
  password: string
  name: string
  price: number
  vendorCode: string
  volume: string
  type: string
  readMore: string
  composition: string
  description: string
}

export interface IAuthInput {
  register: UseFormRegister<IInputs>
  errors: Partial<FieldErrorsImpl<IInputs>>
  username?: string
  email?: string
  password?: string
  name?: string
  price?: number
  vendorCode?: string
  volume?: string
  type?: string
  readMore?: string
  composition?: string
  description?: string
  handleChange?: ((value: string) => void) | undefined
}