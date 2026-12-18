export const COLORS = {
  primary: '#3e903a',
  secondary: '#fbce2c',
  tertiary: '#f26731',
  white: '#ffffff',
};

export const CONTACT_INFO = {
  email: 'gnradityaschool@gmail.com',
  phone: '9848912605 / 7337512605 / 8341899401',
  addressLine1: 'MLA Camp Office, 4-139/A/B',
  addressLine2: 'Madhuranagar Colony Achampet - 509375',
};

// Contact form submissions are posted to this Google Form (responses are
// collected in the school's Google Sheet).
export const GOOGLE_FORM = {
  actionUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSeveCDONMNBVQPvmx5v-QbCqDnb6xdu6Wmr-WoscDh51yEnjg/formResponse',
  fields: {
    name: 'entry.733843523',
    email: 'entry.64557627',
    // Add a "Phone" short-answer question to the Google Form and paste its
    // entry ID here (e.g. 'entry.123456789'); until then the phone isn't sent.
    phone: '',
    message: 'entry.903955507',
  },
};

export const SCHOOL_INFO = {
  name: 'G.N.R Group of Institutions',
  subName: 'G.N.R Aditya High School & Geethanjali High School',
  welcomeText: 'Build a strong Base for a Bright Future!',
  schools: [
    {
      name: 'G.N.R Aditya High School',
      address: 'MLA Camp Office Road, Achampet 509 375, Dist. Nagarkurnool'
    },
    {
      name: 'Geetanjali High School',
      address: 'Pragathi College, Achampet- 509 375, Dist. Nagarkurnool'
    }
  ]
};
