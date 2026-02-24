import {
  Mail,
  Phone,
  Send,
  Loader2,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { ourServices } from "../content/ourServices";
import toast from "react-hot-toast";
import { useState } from "react";

interface ContactSectionProps {
  onClose?: () => void;
}

const MIN_LOADING_MS = 800;

const ContactSection = ({ onClose }: ContactSectionProps = {}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      message: "",
      customService: "",
      requirements: [],
    },
    mode: "all",
  });

  // Watch the requirements field to conditionally show custom service input
  const watchedRequirements = watch("requirements");

  const onSubmit = async (data: {
    fullName: string;
    email: string;
    phone: string;
    message?: string;
    requirements?: string[];
    customService?: string;
  }) => {
    setSubmitError(null);
    setIsSubmitting(true);
    const startedAt = Date.now();
    try {
      const requirementIds = Array.isArray(data.requirements) ? data.requirements : [];
      const requirementTitles = requirementIds
        .filter((id) => id !== "others")
        .map((id) => ourServices.find((s) => s.id.toString() === id)?.title)
        .filter(Boolean) as string[];
      if (requirementIds.includes("others") && data.customService?.trim()) {
        requirementTitles.push(`Other: ${data.customService.trim()}`);
      }

      const res = await fetch("/api/send-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: data.fullName?.trim(),
          email: data.email?.trim(),
          phone: data.phone?.trim(),
          message: data.message?.trim(),
          requirements: requirementTitles,
          customService: requirementIds.includes("others") ? data.customService?.trim() : undefined,
        }),
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        const errMsg =
          result.error ||
          result.message ||
          (res.status === 500 ? "Server error. Check that RESEND_API_KEY and CONTACT_RECIPIENT_EMAIL are set." : "") ||
          `Failed to send (${res.status}). Try again.`;
        setSubmitError(errMsg);
        toast.error(errMsg, { duration: 6000 });
        return;
      }
      setSentSuccess(true);
      reset();
      toast.success("Message sent successfully! We'll get back to you soon.");
      if (onClose) onClose();
    } catch (err) {
      const isNetwork = err instanceof TypeError && (err as Error).message?.includes("fetch");
      const errMsg = isNetwork
        ? "Could not reach server. Run: npm run dev:api in another terminal, then try again."
        : "Something went wrong. Please try again.";
      setSubmitError(errMsg);
      toast.error(errMsg, { duration: 6000 });
    } finally {
      const elapsed = Date.now() - startedAt;
      const wait = Math.max(0, MIN_LOADING_MS - elapsed);
      if (wait > 0) {
        setTimeout(() => setIsSubmitting(false), wait);
      } else {
        setIsSubmitting(false);
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="contact" className={`${onClose ? 'py-8' : 'py-24'} bg-background text-primary-foreground`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 ${onClose ? 'lg:grid-cols-1' : 'lg:grid-cols-2'} gap-16 items-center`}>
          {/* Left Column - Contact Info */}
          {!onClose && (
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
              <div>Let's Build</div>
              <div>
                Something <span className="text-accent">Together</span>
              </div>
            </h2>

            {/* Yellow separator line */}
            <div className="w-full h-0.5 bg-accent mb-8"></div>

            <p className="text-lg md:text-xl text-white mb-8 leading-relaxed">
              Share your next project with us. We turn concepts into
              scalable digital products that deliver real impact.
            </p>

            <div className="space-y-8 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-black" />
                </div>
                <div>
                  <p className="font-bold text-white text-lg">Email</p>
                  <a
                    href="mailto:Alphawavesolutions5@gmail.com"
                    className="text-white hover:text-accent transition-colors"
                  >
                    Alphawavesolutions5@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-black" />
                </div>
                <div>
                  <p className="font-bold text-white text-lg">Phone</p>
                  <a
                    href="tel:+919741878483"
                    className="text-white hover:text-accent transition-colors"
                  >
                    +91 9741878483
                  </a>
                </div>
              </div>
            </div>
          </div>
          )}

          {/* Right Column - Contact Form */}
          <Card className="p-8 animate-slide-up bg-background text-foreground">
            {sentSuccess ? (
              <div className="text-center py-6">
                <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Message sent successfully</h3>
                <p className="text-muted-foreground mb-6">
                  Thank you for reaching out. We've received your message and will get back to you soon.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => { setSentSuccess(false); setSubmitError(null); }}
                  className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                >
                  Send another message
                </Button>
              </div>
            ) : (
            <>
            <h3 className="text-2xl font-bold mb-6">Start a Conversation</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors duration-300 bg-background"
                    placeholder="Enter your full name"
                    {...register("fullName", {
                      required: "Full Name is required",
                      validate: (value) => {
                        if (value.trim() === "") {
                          return "Full Name is required";
                        }
                      },
                    })}
                  />
                  {errors.fullName && (
                    <small className="text-red-500">
                      {errors.fullName.message}
                    </small>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors duration-300 bg-background"
                    placeholder="Enter your phone number"
                    {...register("phone", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^\+?[\d\s\-()]{6,14}\d$/,
                        message: "Entered phone number is invalid",
                      },
                    })}
                  />
                  {errors.phone && (
                    <small className="text-red-500">
                      {errors.phone.message}
                    </small>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors duration-300 bg-background"
                  placeholder="Enter your email address"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
                      message: "Invalid email address",
                    },
                  })}
                />
                {errors.email && (
                  <small className="text-red-500">{errors.email.message}</small>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Services Needed *
                </label>
                <div className="space-y-2 max-h-32 overflow-y-auto border border-border rounded-lg p-3 bg-background">
                  {ourServices.map((service) => (
                    <div key={service.id} className="flex items-center gap-2">
                      <input
                        id={service.id.toString()}
                        type="checkbox"
                        value={service.id.toString()}
                        className="rounded-md accent-primary1 w-4 h-4 accent-yellowClr"
                        {...register("requirements", {
                          required: "Please select at least one requirement",
                        })}
                      />
                      <label
                        htmlFor={service.id.toString()}
                        className="cursor-pointer text-sm"
                      >
                        {service.title}
                      </label>
                    </div>
                  ))}
                  {/* Others option */}
                  <div className="flex items-center gap-2">
                    <input
                      id="others"
                      type="checkbox"
                      value="others"
                      className="rounded-md accent-primary1 w-4 h-4"
                      {...register("requirements", {
                        required: "Please select at least one requirement",
                      })}
                    />
                    <label htmlFor="others" className="cursor-pointer text-sm">
                      Others
                    </label>
                  </div>
                  {/* Conditional input for custom service */}
                  {watchedRequirements &&
                    Array.isArray(watchedRequirements) &&
                    watchedRequirements.includes("others") && (
                      <div className="ml-6 space-y-1">
                        <input
                          type="text"
                          placeholder="Please specify your service requirement"
                          className="w-full px-3 py-2 border border-border rounded-md text-sm bg-background"
                          {...register("customService", {
                            required: watchedRequirements?.includes("others")
                              ? "Please specify your service requirement"
                              : false,
                            validate: (value) => {
                              if (
                                watchedRequirements?.includes("others") &&
                                value.trim() === ""
                              ) {
                                return "Please specify your service requirement";
                              }
                            },
                          })}
                        />
                        {errors.customService && (
                          <small className="text-red-500 text-xs">
                            {errors.customService.message}
                          </small>
                        )}
                      </div>
                    )}
                </div>
                {errors.requirements && (
                  <small className="text-red-500">
                    {errors.requirements.message}
                  </small>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors duration-300 bg-background resize-none"
                  placeholder="Tell us about your project requirements, timeline, and any specific goals..."
                  {...register("message")}
                ></textarea>
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full group"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
              {submitError && (
                <p className="text-sm text-red-500 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 mt-2">
                  {submitError}
                </p>
              )}
            </form>
            </>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
