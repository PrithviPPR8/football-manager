const formatZodErrors = (error) => {
    const errors = {};

    for (const issue of error.issues) {
        errors[issue.path[0]] = issue.message;
    }

    return errors;
};

module.exports = formatZodErrors;