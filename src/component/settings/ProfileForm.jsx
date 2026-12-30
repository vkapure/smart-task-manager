import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import FormError from "@/component/FormError";
import TextField from "@/component/TextField";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { profileSchema } from "@/utils/validation";

function ProfileForm() {
  const { user, updateProfile } = useAuth();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty, isSubmitting },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user.name, email: user.email },
  });

  async function onSubmit(values) {
    try {
      await updateProfile(values);
      reset(values); // the saved values are the new starting point
      toast.success("Profile updated");
    } catch (error) {
      setError("root", { message: error.message });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid max-w-sm gap-4"
    >
      <FormError error={errors.root} />
      <TextField
        label="Name"
        autoComplete="name"
        error={errors.name}
        {...register("name")}
      />
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email}
        {...register("email")}
      />
      <Button
        type="submit"
        disabled={!isDirty || isSubmitting}
        className="justify-self-start"
      >
        {isSubmitting ? "Saving..." : "Save changes"}
      </Button>
    </form>
  );
}

export default ProfileForm;
