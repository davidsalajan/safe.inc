import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertContactSubmissionSchema, type InsertContactSubmission } from "@shared/schema";
import { Link } from "wouter";
import { z } from "zod";

// Extended schema for sign-up form
const signUpSchema = z.object({
  // Organization Details
  organisationName: z.string().min(1, "Organisation name is required"),
  abn: z.string().optional(),
  organisationType: z.enum(["childcare", "education", "healthcare", "community", "government", "other"]),
  
  // Contact Person
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  position: z.string().min(1, "Position is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(1, "Phone number is required"),
  
  // Address
  address: z.string().min(1, "Address is required"),
  suburb: z.string().min(1, "Suburb is required"),
  state: z.enum(["NSW", "VIC", "QLD", "WA", "SA", "TAS", "ACT", "NT"]),
  postcode: z.string().min(4, "Valid postcode required"),
  
  // Additional Information
  numberOfChildren: z.string().optional(),
  currentSystems: z.string().optional(),
  additionalInfo: z.string().optional(),
});

type SignUpForm = z.infer<typeof signUpSchema>;

export default function SignUpPage() {
  const { toast } = useToast();
  
  const form = useForm<SignUpForm>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      organisationName: "",
      abn: "",
      organisationType: "childcare",
      firstName: "",
      lastName: "",
      position: "",
      email: "",
      phone: "",
      address: "",
      suburb: "",
      state: "NSW",
      postcode: "",
      numberOfChildren: "",
      currentSystems: "",
      additionalInfo: "",
    }
  });

  const signUpMutation = useMutation({
    mutationFn: async (data: SignUpForm) => {
      // Convert to contact submission format for now
      const contactData: InsertContactSubmission = {
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        organisation: data.organisationName,
        enquiryType: "general" as const,
        message: `Sign-up request from ${data.organisationName}. Position: ${data.position}, Phone: ${data.phone}, Address: ${data.address}, ${data.suburb}, ${data.state} ${data.postcode}. Additional info: ${data.additionalInfo || "None"}`
      };
      
      const response = await apiRequest('POST', '/api/contact', contactData);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Application Submitted!",
        description: "Thank you for your interest in SAFE. We will be in touch within 2 business days.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit application. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: SignUpForm) => {
    signUpMutation.mutate(data);
  };

  return (
    <main role="main" className="py-20 lg:py-32 bg-muted/30">
      <Container>
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              Sign Up for SAFE
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join the SAFE platform and help protect children in your organisation. Complete the form below and our team will be in touch within 2 business days.
            </p>
          </div>

          {/* Form */}
          <div className="glass-card rounded-3xl p-8" data-testid="sign-up-form">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {/* Organisation Details */}
                <div className="space-y-6">
                  <h2 className="text-2xl font-semibold border-b border-border pb-3">Organisation Details</h2>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="organisationName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Organisation Name *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter organisation name" 
                              {...field} 
                              data-testid="input-organisation-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="abn"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>ABN (Optional)</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter ABN" 
                              {...field} 
                              data-testid="input-abn"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="organisationType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Organisation Type *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-organisation-type">
                              <SelectValue placeholder="Select organisation type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="childcare">Childcare Centre</SelectItem>
                            <SelectItem value="education">Educational Institution</SelectItem>
                            <SelectItem value="healthcare">Healthcare Provider</SelectItem>
                            <SelectItem value="community">Community Organisation</SelectItem>
                            <SelectItem value="government">Government Agency</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Contact Person */}
                <div className="space-y-6">
                  <h2 className="text-2xl font-semibold border-b border-border pb-3">Contact Person</h2>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter first name" 
                              {...field} 
                              data-testid="input-first-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last Name *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter last name" 
                              {...field} 
                              data-testid="input-last-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="position"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Position/Role *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter your position" 
                              {...field} 
                              data-testid="input-position"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address *</FormLabel>
                          <FormControl>
                            <Input 
                              type="email" 
                              placeholder="Enter email address" 
                              {...field}
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Enter phone number" 
                            {...field} 
                            data-testid="input-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Address */}
                <div className="space-y-6">
                  <h2 className="text-2xl font-semibold border-b border-border pb-3">Organisation Address</h2>
                  
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Street Address *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Enter street address" 
                            {...field} 
                            data-testid="input-address"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="suburb"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Suburb *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter suburb" 
                              {...field} 
                              data-testid="input-suburb"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="state"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>State *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-state">
                                <SelectValue placeholder="Select state" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="NSW">NSW</SelectItem>
                              <SelectItem value="VIC">VIC</SelectItem>
                              <SelectItem value="QLD">QLD</SelectItem>
                              <SelectItem value="WA">WA</SelectItem>
                              <SelectItem value="SA">SA</SelectItem>
                              <SelectItem value="TAS">TAS</SelectItem>
                              <SelectItem value="ACT">ACT</SelectItem>
                              <SelectItem value="NT">NT</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="postcode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Postcode *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter postcode" 
                              {...field} 
                              data-testid="input-postcode"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Additional Information */}
                <div className="space-y-6">
                  <h2 className="text-2xl font-semibold border-b border-border pb-3">Additional Information (Optional)</h2>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="numberOfChildren"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Approximate Number of Children in Care</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g. 50-100" 
                              {...field} 
                              data-testid="input-number-children"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="currentSystems"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Child Management Systems</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g. KindyHub, EYM" 
                              {...field} 
                              data-testid="input-current-systems"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="additionalInfo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Additional Information or Questions</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us anything else we should know..." 
                            rows={4} 
                            className="resize-none"
                            {...field}
                            data-testid="textarea-additional-info"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                {/* Submit Button */}
                <div className="pt-6 border-t border-border">
                  <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <Button 
                      type="button" 
                      variant="outline"
                      asChild
                      data-testid="button-back-home"
                    >
                      <Link href="/">Back to Home</Link>
                    </Button>
                    
                    <Button 
                      type="submit" 
                      className="glow-effect text-lg px-8 py-6 h-auto"
                      disabled={signUpMutation.isPending}
                      data-testid="button-submit-application"
                    >
                      {signUpMutation.isPending ? "Submitting..." : "Submit Application"}
                    </Button>
                  </div>
                  
                  <p className="text-xs text-muted-foreground text-center mt-6">
                    By submitting this form, you agree to our privacy policy and terms of service. We will contact you within 2 business days.
                  </p>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </Container>
    </main>
  );
}