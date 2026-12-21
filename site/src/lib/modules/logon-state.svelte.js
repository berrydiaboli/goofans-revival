const logonState = new class LogonState {
    /** @type {null | 'signup' | 'login'} */
    active = $state(null)
}

export default logonState;