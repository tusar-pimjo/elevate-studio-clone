import { ArrowLeft } from "lucide-react";
import React from "react";
import ButtonLink from "../components/ui/ButtonLink";

const NotFound: React.FC = () => {
  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden bg-white md:-mt-20 lg:mt-8">
      <div className="relative z-30 mx-auto w-full max-w-[600px] px-4 text-center">
        {/* Large 404 Text */}
        <div>
          <svg
            width="628"
            height="237"
            viewBox="0 0 628 237"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mx-auto max-w-[250px] lg:max-w-full"
          >
            <path
              d="M106.69 236.679V195.48H0V162.981L76.8166 0.320312H116.046L39.229 162.981H106.69V98.9672H141.487V162.981H164.959V195.48H141.487V236.679H106.69Z"
              fill="#181B25"
            />
            <g clip-path="url(#clip0_18271_12168)">
              <path
                d="M335.98 64.8593L381.649 18.9961L412.939 50.419L367.27 96.2812H431.855V140.719H367.27L412.939 186.581L381.649 218.003L335.98 172.141V237H291.73V172.141L246.061 218.003L214.772 186.581L260.441 140.719H195.855V96.2812H260.441L214.771 50.418L246.062 18.997L291.73 64.8593V0H335.98V64.8593Z"
                fill="#E2E1E8"
              />
            </g>
            <path
              d="M569.442 236.679V195.48H462.752V162.981L539.569 0.320312H578.797L501.981 162.981H569.442V98.9672H604.239V162.981H627.711V195.48H604.239V236.679H569.442Z"
              fill="#181B25"
            />
            <defs>
              <clipPath id="clip0_18271_12168">
                <rect
                  width="236"
                  height="237"
                  fill="white"
                  transform="translate(195.855)"
                />
              </clipPath>
            </defs>
          </svg>
        </div>

        <h1 className="text-display-md font-semibold -tracking-[0.96px] text-text-primary lg:mt-[134px] lg:text-display-lg">
          Page Not Found
        </h1>
        <p className="mx-auto mt-3 text-md text-text-secondary md:text-lg lg:max-w-[424px]">
          Sorry, the page you are looking for doesn't exist or has been moved.
          Please check your keywords.
        </p>

        <ButtonLink
          to={typeof window !== "undefined" ? window.location.origin : "/"}
          className="mt-9"
        >
          <ArrowLeft />
          Start Your Project
        </ButtonLink>
      </div>
    </section>
  );
};

export default NotFound;
