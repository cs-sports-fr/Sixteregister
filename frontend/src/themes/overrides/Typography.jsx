export default function Typography(theme) {
    return {
        MuiTypography: {
            styleOverrides: {
                root: {
                    color: theme.palette.text.primary,
                },
                separator: {
                    color: theme.palette.text.disabled,

                },
                login: {
                    fontFamily: theme.typography.fontFamily,
                }
            },
        },
    };
}