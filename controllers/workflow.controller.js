import dayjs from "dayjs";
import Subscription from "../models/subscription.model.js";
import { sendReminderEmail } from "../config/utils/send-email.js"

import { serve } from "@upstash/workflow/express";

const REMINDERS = [7, 5, 2, 1];

export const sendReminders = serve(async (context) => {
    const { subscriptionId } = context.requestPayload;
    const subscription = await fetchSubscription(context, subscriptionId);

    if (!subscription || subscription.status !== 'Active') {
        return;
    }

    const renewalDate = dayjs(subscription.renewalDate);

    if (renewalDate.isBefore(dayjs())) {
        console.log(`Renewal date has passed for subscription ${subscriptionId}. Stopping workflow.`);
        return;
    }

    for (const daysBefore of REMINDERS) {
        const reminderDate = renewalDate.subtract(daysBefore, 'day');
        const label = `${daysBefore} days before reminder`;

        if (reminderDate.isAfter(dayjs())) {
            await sleepUntilReminder({
                context,
                label: `Reminder ${daysBefore} days before `,
                reminderDate
            });
        }

        if (reminderDate.isSame(dayjs(), 'day')) {
            await triggerReminder({ context, label: `${daysBefore} days before reminder`, subscription });
        }
    }
});

const fetchSubscription = async (context, subscriptionId) => {
    return await context.run('get subscription', async () => {
        return Subscription.findById(subscriptionId).populate('user', 'name email');
    });
};

const sleepUntilReminder = async ({ context, label, reminderDate }) => {
    console.log(`Sleeping until ${label} reminder at ${reminderDate}`);
    await context.sleepUntil(label, reminderDate.toDate());
}

const triggerReminder = async ({ context, label, subscription }) => {
    return await context.run(label, async () => {
        console.log(`Triggering ${label} reminder`);

        await sendReminderEmail({
            to: subscription.user.email,
            type: label,
            subscription,
        });
    })
}