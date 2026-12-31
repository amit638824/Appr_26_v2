export const responseHolder = (res, code = 200, success = true, message = '', result = []) => {
    return res.json({
        code: code,
        success: success,
        message: message,
        result: result
    })
}
