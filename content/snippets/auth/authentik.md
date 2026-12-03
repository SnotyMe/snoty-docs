Enter the URL of your Authentik instance to fill it in below:
:user-environment-input{name="authentik-url"}

::steps{level="4"}
  #### Create an Application

  - Go to **Applications** → **Applications** and click **New Application**.
  - Give it an **Application Name** and **Slug** (like `Snoty` and `snoty`)
  - (optional) Open **UI Settings** and specify branding:
    - **Launch URL**: set to your Snoty URL (:user-environment-value{name="frontend-url" code})
    - **Icon**: set `https://snoty.me/logo.png`
  - Click **Next** and select the **OAuth2/OpenID Provider**"
  - Click **Next** again and proceed to ***Step 2***

  #### Create the Provider

  Still in the **Configure Provider** Tab from Step 1, set up the OAuth2 Provider configuration.

  - Give it a **Provider Name** (like `Snoty`)
  - **Authorization Flow**: select the option ending with `implicit-consent`
    - This will skip a separate "are you sure you want to give Snoty access to your account?" prompt
  - (optional) set the **Client ID** to something readable (like `snoty`)
  - Copy the Client ID and Client Secret - you will need it in a second
  - **Redirect URI**: add :snippet-slot{name="redirect-uri"}
  - Open **Advanced protocol settings** and make necessary adjustments:
    - Configure reasonable validity times, for example:
      - **Access Token Validity**: `hours=24`
      - **Refresh Token Validity**: `days=30`
      - **Refresh Token Threshold**: `days=7` *(extends session by 30d in the last 7d of the old session)*
    - **Available Scopes**: search for `OpenID 'offline_access'` and move it to the **Selected Scopes**
      - This is necessary for automatic session extension ("remember me" logins)
    - (optional) **Subject Mode**: set to "Based on the User's ID" to keep consistent IDs between Authentik and Snoty
    - **Issuer mode**: set to "Same identifier"

  #### Finish setup
  Click "Next", skip the "Configure Bindings" step and finish the setup by clicking "Create Application".

  Now, you will have to configure Snoty:
::
