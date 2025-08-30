import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertContactSubmissionSchema, type InsertContactSubmission } from "@shared/schema";
import { Link } from "wouter";
import { z } from "zod";

// Original SAFE form schema
const signUpSchema = z.object({
  userType: z.enum(["Service", "Enterprise"]),
  serviceType: z.string().optional(),
  usingSoftware: z.enum(["true", "false"]).optional(),
  softwareType: z.string().optional(),
  otherSoftware: z.string().optional(),
  sourceInfo: z.string().optional(),
  otherSourceInfo: z.string().optional(),
  
  // Service Details
  serviceName: z.string().optional(),
  fdcService: z.string().optional(),
  address: z.string().optional(),
  suburb: z.string().optional(),
  state: z.string().optional(),
  postcode: z.string().optional(),
  servicePhone: z.string().optional(),
  serviceEmail: z.string().optional(),
  
  // Personal Details
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  directorPhone: z.string().optional(),
  directorEmail: z.string().optional(),
  positionType: z.string().optional(),
  
  // Pricing
  approvedChildren: z.string().optional(),
});

type SignUpForm = z.infer<typeof signUpSchema>;

export default function SignUpPage() {
  const { toast } = useToast();
  const [showSoftwareInfo, setShowSoftwareInfo] = useState(false);
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [showSoftwareBox, setShowSoftwareBox] = useState(false);
  const [showOtherSoft, setShowOtherSoft] = useState(false);
  const [showOtherSource, setShowOtherSource] = useState(false);
  const [showFdcService, setShowFdcService] = useState(false);
  
  const form = useForm<SignUpForm>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      userType: "Service",
      approvedChildren: "20",
    }
  });

  const signUpMutation = useMutation({
    mutationFn: async (data: SignUpForm) => {
      // Convert to contact submission format for now
      const contactData: InsertContactSubmission = {
        name: `${data.firstName || ''} ${data.lastName || ''}`.trim() || 'SAFE Registration',
        email: data.directorEmail || data.serviceEmail || 'noemail@example.com',
        organisation: data.serviceName || 'Unknown Service',
        enquiryType: "general" as const,
        message: `SAFE Registration - User Type: ${data.userType}, Service: ${data.serviceName || 'N/A'}, Email: ${data.directorEmail || data.serviceEmail || 'N/A'}`
      };
      
      const response = await apiRequest('POST', '/api/contact', contactData);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Registration Submitted!",
        description: "Thank you for registering with SAFE. We will be in touch soon.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit registration. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleUserTypeChange = (value: string) => {
    form.setValue("userType", value as "Service" | "Enterprise");
    if (value === "Service") {
      setShowSoftwareInfo(true);
      setShowServiceForm(false);
    } else {
      setShowSoftwareInfo(false);
      setShowServiceForm(false);
    }
  };

  const handleSoftwareChange = (value: string) => {
    form.setValue("usingSoftware", value as "true" | "false");
    if (value === "true") {
      setShowSoftwareBox(true);
    } else {
      setShowSoftwareBox(false);
      setShowServiceForm(true);
    }
  };

  const handleSoftwareTypeChange = (value: string) => {
    form.setValue("softwareType", value);
    if (value === "Other") {
      setShowOtherSoft(true);
    } else {
      setShowOtherSoft(false);
    }
    
    if (value === "HubHello" || value === "HubWorks!") {
      // Show HubHello login (simplified for now)
      setShowServiceForm(false);
    } else {
      setShowServiceForm(true);
    }
  };

  const handleServiceTypeChange = (value: string) => {
    form.setValue("serviceType", value);
    if (value === "FDC Educator") {
      setShowFdcService(true);
    } else {
      setShowFdcService(false);
    }
  };

  const handleSourceChange = (value: string) => {
    form.setValue("sourceInfo", value);
    if (value === "Other") {
      setShowOtherSource(true);
    } else {
      setShowOtherSource(false);
    }
  };

  const onSubmit = (data: SignUpForm) => {
    signUpMutation.mutate(data);
  };

  return (
    <main role="main" className="py-20 lg:py-32 bg-muted/30">
      <Container>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-4">
              Welcome to the SAFE sign up form
            </h1>
            <div className="glass-card rounded-3xl p-6 text-muted-foreground space-y-4">
              <p>SAFE is a paid program* with a nominal fee to support the future growth and to support its users. Pricing for single service providers (Centre Based Day Care, Registered Care, Outside School Hours Care) is $1 per child/per year based on the approved number of children listed within the services Service Approval form. The minimum cost is $20 for those services that are approved for under 20 children or those services that are not yet approved but planning on doing so soon. FDC Educators are charged a flat rate of $20 per annum for full use of the program and there is no need for them to upload a service approval form. All costs quoted exclude GST.</p>
              <p>* All services and Family Day Care Educators currently accessing either HubWorks! or Educate via the HubHello platform get free access to SAFE.</p>
            </div>
          </div>

          {/* Form */}
          <div className="glass-card rounded-3xl p-8" data-testid="sign-up-form">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="grid lg:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-8">
                  {/* User Type Selection */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Which best describes you?</h3>
                    <FormField
                      control={form.control}
                      name="userType"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <RadioGroup
                              onValueChange={(value) => {
                                field.onChange(value);
                                handleUserTypeChange(value);
                              }}
                              defaultValue={field.value}
                              className="space-y-3"
                            >
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Service" id="service" data-testid="radio-service" />
                                <label htmlFor="service">A single Service</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Enterprise" id="enterprise" data-testid="radio-enterprise" />
                                <div>
                                  <label htmlFor="enterprise">An Enterprise</label>
                                  <div className="text-sm text-muted-foreground">(Enterprises run multiple services)</div>
                                </div>
                              </div>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Software Info - Single Service Flow */}
                  {showSoftwareInfo && (
                    <div className="space-y-6">
                      <FormField
                        control={form.control}
                        name="serviceType"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Select onValueChange={(value) => {
                                field.onChange(value);
                                handleServiceTypeChange(value);
                              }}>
                                <SelectTrigger data-testid="select-service-type">
                                  <SelectValue placeholder="Service Type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="CDC">Centre-based Day Care</SelectItem>
                                  <SelectItem value="OSHC">Outside School Hours Care</SelectItem>
                                  <SelectItem value="FDC Service">Family Day Care (Services)</SelectItem>
                                  <SelectItem value="FDC Educator">Family Day Care (Educator)</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="space-y-4">
                        <h4 className="text-base font-medium">Are you using a childcare management software currently?</h4>
                        <FormField
                          control={form.control}
                          name="usingSoftware"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <RadioGroup
                                  onValueChange={(value) => {
                                    field.onChange(value);
                                    handleSoftwareChange(value);
                                  }}
                                  defaultValue={field.value}
                                  className="space-y-2"
                                >
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="true" id="software-yes" data-testid="radio-software-yes" />
                                    <label htmlFor="software-yes">Yes</label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="false" id="software-no" data-testid="radio-software-no" />
                                    <label htmlFor="software-no">No</label>
                                  </div>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      {showSoftwareBox && (
                        <div className="space-y-4">
                          <h4 className="text-base font-medium">Which software are you using?</h4>
                          <FormField
                            control={form.control}
                            name="softwareType"
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <Select onValueChange={(value) => {
                                    field.onChange(value);
                                    handleSoftwareTypeChange(value);
                                  }}>
                                    <SelectTrigger data-testid="select-software-type">
                                      <SelectValue placeholder="Select software" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="ACMS">ACMS</SelectItem>
                                      <SelectItem value="Austral CCMS">Austral CCMS</SelectItem>
                                      <SelectItem value="BASYS">BASYS</SelectItem>
                                      <SelectItem value="Brainchild">Brainchild</SelectItem>
                                      <SelectItem value="Child Care Central">Child Care Central</SelectItem>
                                      <SelectItem value="Child Care Management System">Child Care Management System</SelectItem>
                                      <SelectItem value="ChildCareplus">ChildCareplus</SelectItem>
                                      <SelectItem value="City Manager">City Manager</SelectItem>
                                      <SelectItem value="Fully Booked">Fully Booked</SelectItem>
                                      <SelectItem value="Harmony">Harmony</SelectItem>
                                      <SelectItem value="Heartbeat4Kidz">Heartbeat4Kidz</SelectItem>
                                      <SelectItem value="HubHello">HubHello</SelectItem>
                                      <SelectItem value="HubWorks!">HubWorks!</SelectItem>
                                      <SelectItem value="Keikio">Keikio</SelectItem>
                                      <SelectItem value="Kids Wizz">Kids Wizz</SelectItem>
                                      <SelectItem value="KidsXap">KidsXap</SelectItem>
                                      <SelectItem value="Kidsoft">Kidsoft</SelectItem>
                                      <SelectItem value="KindCare">KindCare</SelectItem>
                                      <SelectItem value="Kindy Manager">Kindy Manager</SelectItem>
                                      <SelectItem value="Kindyworks">Kindyworks</SelectItem>
                                      <SelectItem value="Kiosk Identification System">Kiosk Identification System</SelectItem>
                                      <SelectItem value="OneCustomer">OneCustomer</SelectItem>
                                      <SelectItem value="QikKids">QikKids</SelectItem>
                                      <SelectItem value="SmartFees">SmartFees</SelectItem>
                                      <SelectItem value="Spike">Spike</SelectItem>
                                      <SelectItem value="starCare">starCare</SelectItem>
                                      <SelectItem value="TheCareApp">TheCareApp</SelectItem>
                                      <SelectItem value="Xplor">Xplor</SelectItem>
                                      <SelectItem value="Other">Other</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          {showOtherSoft && (
                            <FormField
                              control={form.control}
                              name="otherSoftware"
                              render={({ field }) => (
                                <FormItem>
                                  <FormControl>
                                    <Input placeholder="Other software" {...field} data-testid="input-other-software" />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          )}
                        </div>
                      )}

                      <div className="space-y-4">
                        <h4 className="text-base font-medium">How did you hear about SAFE?</h4>
                        <FormField
                          control={form.control}
                          name="sourceInfo"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Select onValueChange={(value) => {
                                  field.onChange(value);
                                  handleSourceChange(value);
                                }}>
                                  <SelectTrigger data-testid="select-source-info">
                                    <SelectValue placeholder="Select Method" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Social media">Social media</SelectItem>
                                    <SelectItem value="Industry">Industry</SelectItem>
                                    <SelectItem value="Email marketing">Email marketing</SelectItem>
                                    <SelectItem value="Word of mouth">Word of mouth</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                  </SelectContent>
                                </Select>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        {showOtherSource && (
                          <FormField
                            control={form.control}
                            name="otherSourceInfo"
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <Input placeholder="Please specify" {...field} data-testid="input-other-source" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        )}
                      </div>
                    </div>
                  )}

                  {/* Service Form */}
                  {showServiceForm && (
                    <div className="space-y-8">
                      {/* Service Details */}
                      <div className="space-y-6">
                        <h3 className="text-lg font-semibold border-b border-border pb-2">Service Details</h3>
                        
                        <FormField
                          control={form.control}
                          name="serviceName"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input placeholder="Service Name" {...field} data-testid="input-service-name" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        {showFdcService && (
                          <FormField
                            control={form.control}
                            name="fdcService"
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <Input placeholder="What FDC Service do you belong to?" {...field} data-testid="input-fdc-service" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        )}

                        <FormField
                          control={form.control}
                          name="address"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input placeholder="Address" {...field} data-testid="input-address" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <FormField
                            control={form.control}
                            name="suburb"
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <Input placeholder="Suburb" {...field} data-testid="input-suburb" />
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
                                <FormControl>
                                  <Select onValueChange={field.onChange}>
                                    <SelectTrigger data-testid="select-state">
                                      <SelectValue placeholder="State" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="ACT">ACT</SelectItem>
                                      <SelectItem value="NSW">NSW</SelectItem>
                                      <SelectItem value="NT">NT</SelectItem>
                                      <SelectItem value="QLD">QLD</SelectItem>
                                      <SelectItem value="SA">SA</SelectItem>
                                      <SelectItem value="TAS">TAS</SelectItem>
                                      <SelectItem value="WA">WA</SelectItem>
                                      <SelectItem value="VIC">VIC</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="postcode"
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <Input placeholder="Postcode" {...field} data-testid="input-postcode" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="servicePhone"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input placeholder="Phone" {...field} data-testid="input-service-phone" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="serviceEmail"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input placeholder="Email" {...field} data-testid="input-service-email" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      {/* Your Details */}
                      <div className="space-y-6">
                        <h3 className="text-lg font-semibold border-b border-border pb-2">Your Details</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="firstName"
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <Input placeholder="First Name" {...field} data-testid="input-first-name" />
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
                                <FormControl>
                                  <Input placeholder="Last Name" {...field} data-testid="input-last-name" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="directorPhone"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input placeholder="Phone" {...field} data-testid="input-director-phone" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="directorEmail"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input placeholder="Email" {...field} data-testid="input-director-email" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="positionType"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Select onValueChange={field.onChange}>
                                  <SelectTrigger data-testid="select-position-type">
                                    <SelectValue placeholder="Position Type" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Accountant">Accountant</SelectItem>
                                    <SelectItem value="Administration">Administration</SelectItem>
                                    <SelectItem value="Assistant Program Manager">Assistant Program Manager</SelectItem>
                                    <SelectItem value="Bursar">Bursar</SelectItem>
                                    <SelectItem value="Chairperson">Chairperson</SelectItem>
                                    <SelectItem value="Chief Executive Officer">Chief Executive Officer</SelectItem>
                                    <SelectItem value="Community Worker">Community Worker</SelectItem>
                                    <SelectItem value="Consultant">Consultant</SelectItem>
                                    <SelectItem value="Coordinator">Coordinator</SelectItem>
                                    <SelectItem value="Cook">Cook</SelectItem>
                                    <SelectItem value="Development Officer">Development Officer</SelectItem>
                                    <SelectItem value="Director">Director</SelectItem>
                                    <SelectItem value="Executive Officer">Executive Officer</SelectItem>
                                    <SelectItem value="General Manager">General Manager</SelectItem>
                                    <SelectItem value="Librarian">Librarian</SelectItem>
                                    <SelectItem value="Manager">Manager</SelectItem>
                                    <SelectItem value="Not Specified">Not Specified</SelectItem>
                                    <SelectItem value="Operator">Operator</SelectItem>
                                    <SelectItem value="President">President</SelectItem>
                                    <SelectItem value="Principal">Principal</SelectItem>
                                    <SelectItem value="Program Leader">Program Leader</SelectItem>
                                    <SelectItem value="Program Manager">Program Manager</SelectItem>
                                    <SelectItem value="Project Officer">Project Officer</SelectItem>
                                    <SelectItem value="Secretary">Secretary</SelectItem>
                                    <SelectItem value="Team Leader">Team Leader</SelectItem>
                                    <SelectItem value="Treasurer">Treasurer</SelectItem>
                                  </SelectContent>
                                </Select>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="glow-effect w-full"
                        disabled={signUpMutation.isPending}
                        data-testid="button-submit"
                      >
                        {signUpMutation.isPending ? "Submitting..." : "Submit"}
                      </Button>
                    </div>
                  )}

                  {/* Enterprise Form */}
                  {form.watch("userType") === "Enterprise" && !showSoftwareInfo && (
                    <div className="glass-card rounded-lg p-6 text-center">
                      <p className="text-muted-foreground">Only single service signups are open at this stage.<br />Enterprise signups will begin soon.</p>
                    </div>
                  )}
                </div>

                {/* Right Column - Pricing */}
                <div className="space-y-6">
                  <div className="glass-card rounded-lg p-6 space-y-4">
                    <h3 className="text-lg font-semibold">Number of approved children for your service:</h3>
                    <FormField
                      control={form.control}
                      name="approvedChildren"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input 
                              type="number" 
                              {...field} 
                              data-testid="input-approved-children"
                              className="text-center"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="text-sm text-muted-foreground">
                      Please upload a copy of your service approval form.
                    </div>
                    
                    <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                      <Input type="file" accept="application/pdf,image/*" data-testid="input-service-approval" />
                    </div>
                  </div>

                  <div className="glass-card rounded-lg p-6 space-y-4">
                    <div className="text-right">
                      <div className="text-2xl font-bold">$22.00</div>
                      <div className="text-sm text-muted-foreground">Total amount payable (including GST):</div>
                    </div>
                  </div>

                  <div className="glass-card rounded-lg p-6 space-y-4">
                    <h3 className="text-lg font-semibold">Credit/Debit Card Information:</h3>
                    <Input placeholder="Name on Card" data-testid="input-card-name" />
                    <Input placeholder="Card Number" data-testid="input-card-number" />
                    <Input placeholder="Expiry MM/YY" data-testid="input-card-expiry" />
                  </div>
                </div>
              </form>
            </Form>
          </div>
          
          <div className="mt-8 text-center">
            <Button variant="outline" asChild>
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}