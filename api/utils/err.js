/**
 * Custom error object
 */
module.exports = class CError extends Error {
    constructor(code, message) {
        switch (code) {
            case 400:
                message = "BAD_REQUEST: " + message
                break
            case 404:
                message = 'NOT_FOUND: ' + message
                break
            case 500:
                message = 'SERVER_ERROR: ' + message
                break
        }
        super(message)
        this.code = code
    }
}

