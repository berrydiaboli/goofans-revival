const signupState = new class SignupState {
    /** @type {null | 'signup' | 'login'} */
    active = $state(null)
}

export default signupState;