import { QueryClient, useMutation } from "@tanstack/react-query"
import { createClient } from "../utils/supabase/client"

export const useSubmitForm = () => {

const mutation = useMutation({
    mutationFn: async(formTiket: Record<string, unknown>) => {
        const supabase = await createClient();

        const {...tiketData} = formTiket;

        const {error: tiketError} = await supabase.from('dbprecise')
        .insert([tiketData])
        .select()
        .single();

        if (tiketError) {
            throw tiketError;
           
        }
    },
    onSuccess: () => {
     console.log('berhasil')

    },
})

const onSubmit = (formTiket: Record<string, unknown>) => {
mutation.mutate(formTiket);

}

return {
    onSubmit,
    isPending: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
  };
}