export const generateEmailTemplate = ({
  userName,
  subscriptionName,
  renewalDate,
  planName,
  price,
  paymentMethod,
  accountSettingsLink,
  supportLink,
}) => `
<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 0; background-color: #f4f7fa;">
  <table cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
    <tr>
      <td style="background-color: #4a90e2; text-align: center; padding: 20px;">
        <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: bold;">SubDub</h1>
      </td>
    </tr>
    <tr>
      <td style="padding: 40px 30px;">
        <p style="font-size: 16px; margin-bottom: 25px;">Hello <strong style="color: #4a90e2;">${userName}</strong>,</p>
        <p style="font-size: 16px; margin-bottom: 25px;">Your <strong style="color: #4a90e2;">${subscriptionName}</strong> subscription is set to renew soon.</p>
        
        <table cellpadding="15" cellspacing="0" border="0" width="100%" style="background-color: #f0f7ff; border-radius: 8px; margin-bottom: 25px;">
          <tr>
            <td style="font-size: 16px; border-bottom: 1px solid #d0e3ff;">
              <strong>Plan:</strong> ${planName}
            </td>
          </tr>
          <tr>
            <td style="font-size: 16px; border-bottom: 1px solid #d0e3ff;">
              <strong>Renewal Date:</strong> ${renewalDate}
            </td>
          </tr>
          <tr>
            <td style="font-size: 16px; border-bottom: 1px solid #d0e3ff;">
              <strong>Price:</strong> ${price}
            </td>
          </tr>
          <tr>
            <td style="font-size: 16px;">
              <strong>Payment Method:</strong> ${paymentMethod}
            </td>
          </tr>
        </table>

        <p style="font-size: 16px; margin-bottom: 25px;">If you wish to make any changes to your subscription, please visit your account settings before the renewal date.</p>
        
        <div style="text-align: center; margin-bottom: 30px;">
          <a href="${accountSettingsLink}" style="background-color: #4a90e2; color: #ffffff; text-decoration: none; padding: 12px 25px; border-radius: 5px; font-weight: bold; display: inline-block;">Manage Subscription</a>
        </div>
        
        <p style="font-size: 14px; color: #777; margin-top: 20px;">If you need any assistance, feel free to contact our <a href="${supportLink}" style="color: #4a90e2; text-decoration: none;">support team</a>.</p>
      </td>
    </tr>
    <tr>
      <td style="background-color: #f4f7fa; text-align: center; padding: 20px; font-size: 12px; color: #999;">
        <p style="margin: 0;">&copy; ${new Date().getFullYear()} SubDub. All rights reserved.</p>
      </td>
    </tr>
  </table>
</div>
`;

export const emailTemplates = [
  {
    label: "7 days before reminder",
    generateSubject: (data) => `📅 Reminder: Your ${data.subscriptionName} Subscription Renews in 7 Days!`,
    generateBody: (data) => generateEmailTemplate({
      userName: data.userName,
      subscriptionName: data.subscriptionName,
      renewalDate: data.renewalDate,
      planName: data.planName,
      price: data.price,
      paymentMethod: data.paymentMethod,
      accountSettingsLink: data.accountSettingsLink,
      supportLink: data.supportLink,
    }),
  },
  {
    label: "5 days before reminder",
    generateSubject: (data) => `⏳ ${data.subscriptionName} Renews in 5 Days - Stay Subscribed!`,
    generateBody: (data) => generateEmailTemplate({
      userName: data.userName,
      subscriptionName: data.subscriptionName,
      renewalDate: data.renewalDate,
      planName: data.planName,
      price: data.price,
      paymentMethod: data.paymentMethod,
      accountSettingsLink: data.accountSettingsLink,
      supportLink: data.supportLink,
    }),
  },
  {
    label: "2 days before reminder",
    generateSubject: (data) => `🚀 Upcoming Renewal: ${data.subscriptionName} in 2 Days`,
    generateBody: (data) => generateEmailTemplate({
      userName: data.userName,
      subscriptionName: data.subscriptionName,
      renewalDate: data.renewalDate,
      planName: data.planName,
      price: data.price,
      paymentMethod: data.paymentMethod,
      accountSettingsLink: data.accountSettingsLink,
      supportLink: data.supportLink,
    }),
  },
  {
    label: "1 days before reminder", // CHANGED: "1 day" -> "1 days" to match your workflow logic
    generateSubject: (data) => `⚡ Final Reminder: ${data.subscriptionName} Renews Tomorrow!`,
    generateBody: (data) => generateEmailTemplate({
      userName: data.userName,
      subscriptionName: data.subscriptionName,
      renewalDate: data.renewalDate,
      planName: data.planName,
      price: data.price,
      paymentMethod: data.paymentMethod,
      accountSettingsLink: data.accountSettingsLink,
      supportLink: data.supportLink,
    }),
  },
  {
    label: "Final day reminder",
    generateSubject: (data) => `✅ ${data.subscriptionName} Renews Today - You're All Set!`,
    generateBody: (data) => generateEmailTemplate({
      userName: data.userName,
      subscriptionName: data.subscriptionName,
      renewalDate: data.renewalDate,
      planName: data.planName,
      price: data.price,
      paymentMethod: data.paymentMethod,
      accountSettingsLink: data.accountSettingsLink,
      supportLink: data.supportLink,
    }),
  },
];