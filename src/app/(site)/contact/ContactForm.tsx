'use client';

export function ContactForm() {
    return (
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-multi">
            <h3 className="font-serif text-3xl text-brand-navy mb-8">Send a Message</h3>
            <form className="space-y-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" placeholder="First Name" className="w-full px-5 py-4 rounded-xl border border-brand-bg bg-brand-bg focus:outline-none focus:ring-2 focus:ring-brand-gold text-brand-navy" />
                    <input type="text" placeholder="Last Name" className="w-full px-5 py-4 rounded-xl border border-brand-bg bg-brand-bg focus:outline-none focus:ring-2 focus:ring-brand-gold text-brand-navy" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="email" placeholder="Email Address" className="w-full px-5 py-4 rounded-xl border border-brand-bg bg-brand-bg focus:outline-none focus:ring-2 focus:ring-brand-gold text-brand-navy" />
                    <input type="tel" placeholder="Phone Number" className="w-full px-5 py-4 rounded-xl border border-brand-bg bg-brand-bg focus:outline-none focus:ring-2 focus:ring-brand-gold text-brand-navy" />
                </div>

                <div>
                    <label className="block text-sm font-medium text-brand-navy mb-3">I&apos;m interested in</label>
                    <div className="flex flex-wrap gap-3">
                        {['Buying', 'Selling', 'Renting', 'Other'].map(type => (
                            <label key={type} className="cursor-pointer">
                                <input type="radio" name="interest" className="peer sr-only" defaultChecked={type === 'Buying'} />
                                <div className="px-6 py-2 rounded-full border border-brand-muted/20 text-brand-muted peer-checked:bg-brand-navy peer-checked:text-white peer-checked:border-brand-navy transition-colors text-sm font-medium">
                                    {type}
                                </div>
                            </label>
                        ))}
                    </div>
                </div>

                <textarea placeholder="Your Message" rows={4} className="w-full px-5 py-4 rounded-xl border border-brand-bg bg-brand-bg focus:outline-none focus:ring-2 focus:ring-brand-gold text-brand-navy resize-none"></textarea>

                <button type="button" className="w-full py-4 rounded-full bg-brand-gold text-brand-navy font-bold text-lg hover:scale-[1.02] transition-transform shadow-md">
                    Send Message
                </button>

            </form>
        </div>
    );
}
