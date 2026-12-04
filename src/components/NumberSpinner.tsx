import * as React from 'react';
import { NumberField as BaseNumberField } from '@base-ui/react/number-field';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { InputBase } from '@mui/material';

export default function NumberSpinner({
    id: idProp,
    label,
    error,
    size = 'medium',
    ...other
}: BaseNumberField.Root.Props & {
    label?: React.ReactNode;
    size?: 'small' | 'medium';
    error?: boolean;
}) {
    let id = React.useId();
    if (idProp) {
        id = idProp;
    }
    return (
        <BaseNumberField.Root
            {...other}
            render={(props, state) => (
                <FormControl
                    size={size}
                    ref={props.ref}
                    disabled={state.disabled}
                    required={state.required}
                    error={error}
                    variant="outlined"
                    sx={{
                        '& .MuiButton-root': {
                            borderColor: 'divider',
                            minWidth: 0,
                            p: 0,
                            bgcolor: 'action.hover',
                            '&:not(.Mui-disabled)': {
                                color: 'text.primary',
                            },
                        },
                    }}
               className='!border-1 rounded-md !px-2 !border-gray-300 !py-1 !w-20'
               >
                    {props.children}
                </FormControl>
            )}
        >
            <Box sx={{ display: 'flex' }}>
                <BaseNumberField.Decrement
                    render={
                        <Button
                            // variant="outlined"
                            aria-label="Decrease"
                            size={size}
                            className='!bg-transparent '
                            sx={{
                                minWidth: 20,
                                width: 20,
                                height: 20,
                                p: 0,

                            }}
                        />
                    }
                >
                    <RemoveIcon fontSize={size} className='!text-sm !text-gray-500'/>
                </BaseNumberField.Decrement>

                <BaseNumberField.Input
                    id={id}
                    render={(props, state) => (
                        <InputBase
                            className='!bg-transparent !border-none'

                            inputRef={props.ref}
                            value={state.inputValue}
                            onBlur={props.onBlur}
                            onChange={props.onChange}
                            onKeyUp={props.onKeyUp}
                            onKeyDown={props.onKeyDown}
                            onFocus={props.onFocus}
                            slotProps={{
                                input: {
                                    ...props,
                                    size:
                                        Math.max(
                                            (other.min?.toString() || '').length,
                                            state.inputValue.length || 1,
                                        ) + 1,
                                    sx: {

                                        minWidth: "fit",
                                        width: "fit",
                                        height: 20,
                                        p: 0,
                                        '& fieldset': {
                                            border: 'none',
                                        },

                                        textAlign: 'center',
                                    },
                                },
                            }}
                        />
                    )}
                />

                <BaseNumberField.Increment
                    render={
                        <Button
                            // variant="outlined"
                            aria-label="Increase"
                            size={size}
                            className='!bg-transparent'

                            sx={{
                                minWidth: 20,
                                width: 20,
                                height: 20,
                                p: 0,


                            }}
                        />
                    }
                >
                    <AddIcon fontSize={size}
                    className='!text-sm !text-gray-500'
                     />
                </BaseNumberField.Increment>
            </Box>
        </BaseNumberField.Root>
    );
}
