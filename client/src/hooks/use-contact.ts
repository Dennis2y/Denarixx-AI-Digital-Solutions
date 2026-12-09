import { useMutation } from "@tanstack/react-query";
import { api, type ContactInput, type ContactResponse } from "@shared/routes";
import { useLanguage } from "@/hooks/use-language";
import { useToast } from "@/hooks/use-toast";

export function useSubmitContact() {
  const { toast } = useToast();
  const { t } = useLanguage();

  return useMutation({
    mutationFn: async (data: ContactInput): Promise<ContactResponse> => {
      // Validate before sending using shared schema
      const validated = api.contacts.create.input.parse(data);
      
      const res = await fetch(api.contacts.create.path, {
        method: api.contacts.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.contacts.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error(t("contact.form.errorFallback"));
      }

      return api.contacts.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: t("contact.form.success"),
        description: t("contact.form.successDesc"),
        variant: "default",
        className: "bg-background border-primary/20 text-white",
      });
    },
    onError: (error) => {
      toast({
        title: t("contact.form.error"),
        description: error.message || t("contact.form.errorFallback"),
        variant: "destructive",
      });
    }
  });
}
