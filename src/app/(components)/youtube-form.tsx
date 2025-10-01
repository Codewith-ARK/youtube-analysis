"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { extractYouTubeID } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const FormSchema = z.object({
  url: z.string().min(1, { message: "Please paste a YouTube URL to begin." }),
});

export function YoutubeForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      url: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsSubmitting(true);
    const videoId = extractYouTubeID(data.url);
    
    if (videoId) {
      router.push(`/analysis/${videoId}`);
    } else {
      // Fallback for demo purposes, uses a default video ID if extraction fails
      router.push(`/analysis/dQw4w9WgXcQ`);
      toast({
        title: "Using Demo Analysis",
        description: "Could not extract a valid YouTube ID. Showing a demo analysis instead.",
      })
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-4">
        <FormField
          control={form.control}
          name="url"
          render={({ field }) => (
            <FormItem>
              <div className="flex w-full items-center space-x-2">
                <FormControl>
                  <Input
                    placeholder="https://www.youtube.com/watch?v=..."
                    {...field}
                    className="text-base"
                    disabled={isSubmitting}
                  />
                </FormControl>
                <Button variant="default" size="lg" disabled={isSubmitting} className="bg-primary hover:bg-primary/90">
                  {isSubmitting ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <>
                      <span className="hidden sm:inline">Analyze</span>
                      <ArrowRight className="sm:hidden" />
                    </>
                  )}
                </Button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
}
