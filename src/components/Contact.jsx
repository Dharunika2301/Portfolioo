import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaEnvelope,
  FaCopy,
} from "react-icons/fa";

function Contact() {
  const email = "dharunikathangaraj@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    alert("Email copied!");
  };

  return (
    <section
      id="contact"
      className="py-24 px-8 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <h2
          className="
            text-center
            text-7xl
            font-bold
            mb-6
            bg-gradient-to-r
            from-purple-400
            to-cyan-400
            bg-clip-text
            text-transparent
          "
        >
          Get In Touch
        </h2>

        <p className="text-center text-gray-400 text-xl mb-20 max-w-3xl mx-auto">
          Have a question or want to collaborate?
          Feel free to reach out through any
          of these channels.
        </p>

        <div className="grid lg:grid-cols-3 gap-10">

          {/* LEFT SIDE */}
          <div className="lg:col-span-2">

            <div
              className="
                bg-[#080014]
                border
                border-purple-500/20
                rounded-3xl
                p-10
              "
            >
              <h3 className="text-5xl font-bold text-purple-400 mb-10">
                Contact Information
              </h3>

              <div
                className="
                  border
                  border-purple-500/30
                  rounded-3xl
                  p-8
                "
              >
                <h4 className="text-3xl font-bold text-purple-400 mb-8">
                  How to Contact Me
                </h4>

                <p className="text-gray-300 text-xl mb-8">
                  You can send me an email at the address below:
                </p>

                <div
                  className="
                    bg-purple-950/60
                    border
                    border-purple-500/30
                    rounded-2xl
                    p-5
                    flex
                    justify-between
                    items-center
                    mb-8
                  "
                >
                  <span className="text-xl">
                    {email}
                  </span>

                  <button
                    onClick={copyEmail}
                    className="
                      bg-purple-600
                      px-6
                      py-3
                      rounded-xl
                      hover:bg-purple-500
                      transition
                    "
                  >
                    <FaCopy />
                  </button>
                </div>

                <p className="text-gray-400 text-xl mb-6">
                  When sending an email, please include:
                </p>

                <ul className="space-y-4 text-gray-300 text-lg">
                  <li>• Your name</li>
                  <li>• Project details</li>
                  <li>• Collaboration requirements</li>
                  <li>• Expected timeline</li>
                </ul>

              </div>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div>

            <div
              className="
                bg-[#080014]
                border
                border-purple-500/20
                rounded-3xl
                p-10
              "
            >
              <h3 className="text-5xl font-bold mb-10 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Connect with Me
              </h3>

              <div className="space-y-6">

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/dharunika-thangaraj-b97008326"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex
                    items-center
                    gap-6
                    p-6
                    rounded-2xl
                    bg-sky-600
                    hover:scale-105
                    transition
                  "
                >
                  <FaLinkedin size={45} />

                  <div>
                    <h4 className="text-2xl font-bold">
                      LinkedIn
                    </h4>

                    <p className="text-lg">
                      Dharunika Thangaraj
                    </p>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/Dharunika2301"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex
                    items-center
                    gap-6
                    p-6
                    rounded-2xl
                    bg-zinc-700
                    hover:scale-105
                    transition
                  "
                >
                  <FaGithub size={45} />

                  <div>
                    <h4 className="text-2xl font-bold">
                      GitHub
                    </h4>

                    <p className="text-lg">
                      Dharunika2301
                    </p>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex
                    items-center
                    gap-6
                    p-6
                    rounded-2xl
                    bg-gradient-to-r
                    from-purple-600
                    via-pink-500
                    to-orange-400
                    hover:scale-105
                    transition
                  "
                >
                  <FaInstagram size={45} />

                  <div>
                    <h4 className="text-2xl font-bold">
                      Instagram
                    </h4>

                    <p className="text-lg">
                      @dharun.ika
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:dharunikathangaraj@gmail.com"
                  className="
                    flex
                    items-center
                    gap-6
                    p-6
                    rounded-2xl
                    bg-red-500
                    hover:scale-105
                    transition
                  "
                >
                  <FaEnvelope size={45} />

                  <div>
                    <h4 className="text-2xl font-bold">
                      Email
                    </h4>

                    <p className="text-lg">
                      dharunikathangaraj@gmail.com
                    </p>
                  </div>
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;