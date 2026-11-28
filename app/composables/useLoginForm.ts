import { useForm } from "vee-validate";
import { z } from "zod";
import { AuthError } from "~/services/auth.service";
import type { LoginPayload } from "~/types/auth";

const loginRules = {
  username: zodRule(z.string().trim().min(1, "Isi NIP atau nama pengguna.")),
  password: zodRule(z.string().min(1, "Isi kata sandi.")),
};

const MESSAGE_INVALID_CREDENTIALS =
  "NIP/nama pengguna atau kata sandi tidak cocok. Periksa lagi, lalu coba masuk kembali.";
const MESSAGE_UNREACHABLE =
  "Tidak dapat terhubung ke server. Periksa jaringan, lalu coba lagi.";

export const useLoginForm = () => {
  const route = useRoute();
  const { login } = useAuth();

  const submitError = ref<string | null>(null);

  const { defineField, handleSubmit, errors, isSubmitting, setFieldValue } =
    useForm<LoginPayload>({
      validationSchema: loginRules,
      initialValues: { username: "", password: "" },
    });

  const [username, usernameAttrs] = defineField("username");
  const [password, passwordAttrs] = defineField("password");

  const onSubmit = handleSubmit(async (values) => {
    submitError.value = null;

    try {
      await login({
        username: values.username.trim(),
        password: values.password,
      });
    } catch (error) {
      if (error instanceof AuthError) {
        submitError.value = MESSAGE_INVALID_CREDENTIALS;
        setFieldValue("password", "");
      } else {
        submitError.value = MESSAGE_UNREACHABLE;
      }
      return;
    }

    await navigateTo(safeRedirectPath(route.query.redirect), { replace: true });
  });

  return {
    username,
    usernameAttrs,
    password,
    passwordAttrs,
    errors,
    isSubmitting,
    submitError,
    onSubmit,
  };
};
