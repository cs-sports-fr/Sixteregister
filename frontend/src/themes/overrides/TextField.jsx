export default function TextField() {
    return {
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#275BB4', // Hover color (bleu de la charte)
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#275BB4', // Focused color (bleu de la charte)
                        borderWidth: '2px', // Thicker border on focus
                    },
                    height: '2.5rem',
                    
                    '.MuiInputBase-input': {
                        padding: '14px 16px',
                        fontSize: '16px',
                        color: 'black', // Ensures the text color is black
                    },
                },
            },
        },
    };
}
