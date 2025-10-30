import { Button, Field, Input, Stack } from "@chakra-ui/react"
import { PasswordInput } from "./ui/password-input";
import { RiArrowRightLine, RiMailLine } from "react-icons/ri"
import "../styles/Authorization.css";
function Authorization(){
    return (
        <div className="form_container">
            <form>
                <Stack gap="4" align="flex-start" maxW="sm">
                    <Field.Root>
                        <Field.Label>Имя пользователя</Field.Label>
                        <Input />
                    </Field.Root>

                    <Field.Root>
                        <Field.Label>Пароль</Field.Label>
                        <PasswordInput/>
                    </Field.Root>
                    <Button colorPalette="gray" variant="outline">
                        Войти<RiArrowRightLine />
                    </Button>
                </Stack>
            </form>
        </div>
    )
};

export default Authorization;