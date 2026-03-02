export default function Page() {
	return (
		<div className="min-h-screen bg-[#f1f3fb] text-[#0f1c3f]">
			<header className="relative bg-[#0d1b64] text-white">
				<div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:py-6">
					<button className="flex items-center gap-2 text-sm font-medium opacity-80 transition hover:opacity-100">
						<ArrowLeftIcon />
						<span>Back</span>
					</button>
					<div className="text-2xl font-black tracking-[0.15em]">2019</div>
					<button className="p-2 transition hover:bg-white/10">
						<MenuIcon />
					</button>
				</div>

				<div className="mx-auto max-w-5xl px-6 pb-10">
					<div className="flex items-center justify-between rounded-2xl bg-[#24306f] px-8 py-4 shadow-md">
						<div className="flex flex-wrap items-center gap-8 text-sm font-semibold">
							<div className="flex items-center gap-3">
								<div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f8b133] text-xs font-bold text-[#0d1b64]">
									<CheckIcon />
								</div>
								<span className="text-white">Personal details</span>
							</div>
							<div className="flex items-center gap-3">
								<div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-bold text-[#0d1b64]">
									2
								</div>
								<span className="text-white">Order details</span>
							</div>
							<div className="flex items-center gap-3">
								<div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/60 text-xs font-bold text-white">
									3
								</div>
								<span className="text-white/80">Payment</span>
							</div>
							<div className="flex items-center gap-3">
								<div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-xs font-bold text-white/70">
									4
								</div>
								<span className="text-white/70">Confirmation</span>
							</div>
						</div>

						<button className="hidden items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-white md:flex">
							<ArrowLeftIcon />
							<span>Previous step</span>
						</button>
					</div>
				</div>
			</header>

			<main className="relative pb-16">
				<div className="mx-auto -mt-10 grid max-w-6xl grid-cols-1 gap-6 px-6 lg:grid-cols-[2fr_1fr]">
					<section className="bg-white shadow-xl">
						<div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
							<h2 className="text-lg font-semibold">Order items</h2>
							<button className="flex items-center gap-2 text-sm font-semibold text-[#0d1b64] transition hover:opacity-80">
								<PencilIcon />
								<span>Edit shopping cart</span>
							</button>
						</div>

						<div className="divide-y divide-slate-100">
							<div className="flex items-start justify-between gap-4 px-6 py-5">
								<div className="flex items-start gap-4">
									<div className="h-16 w-16 overflow-hidden bg-slate-100">
										<img
											src="https://cdn.discordapp.com/attachments/1235371416237510667/1478073318216302673/apple-iphone-7-7-plus-silicone-case-722515.png?ex=69a7128c&is=69a5c10c&hm=53459188690246759c5945451066dc40fd1ce5d8a372eb6510e5433c1bcf0925&"
											alt="Silicone Case for iPhone 7"
											className="h-full w-full object-cover"
										/>
									</div>
									<div className="space-y-1">
										<div className="font-semibold text-[#0f1c3f]">Silicone Case for iPhone 7</div>
										<div className="text-sm text-slate-500">Product color: Midnight Blue, Turquoise Blue</div>
										<div className="text-xs text-slate-500">Quantity: 2 items</div>
									</div>
								</div>

								<div className="flex flex-col items-end text-right">
									<div className="text-lg font-bold text-[#0d1b64]">€ 36,40</div>
									<div className="text-xs text-slate-500">€ 18,20 per item</div>
								</div>
							</div>

							<div className="flex items-start justify-between gap-4 px-6 py-5">
								<div className="flex items-start gap-4">
									<div className="h-16 w-16 overflow-hidden bg-slate-100">
										<img
											src="https://cdn.discordapp.com/attachments/1235371416237510667/1478073829250306099/pol_pl_9H-Basic-Glass-Hartowane-Szklo-iPhone-7-8-Plus-5-5-Clear-1327_2.png?ex=69a71306&is=69a5c186&hm=25ea924d0175711a57d082d50ac162aee228437332e272657cf283f885ba4d36&"
											alt="Tempered Glass for iPhone"
											className="h-full w-full object-cover"
										/>
									</div>
									<div className="space-y-1">
										<div className="font-semibold text-[#0f1c3f]">Tempered Glass for iPhone</div>
										<div className="text-sm text-slate-500">Size: iPhone 7, iPhone 8</div>
										<div className="text-xs text-slate-500">Quantity: 4 items</div>
									</div>
								</div>

								<div className="flex flex-col items-end text-right">
									<div className="text-lg font-bold text-[#0d1b64]">€ 20,00</div>
									<div className="text-xs text-slate-500">€ 5,00 per item</div>
								</div>
							</div>

							<div className="flex items-start justify-between gap-4 px-6 py-5">
								<div className="flex items-start gap-4">
									<div className="h-16 w-16 overflow-hidden bg-slate-100">
										<img
											src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=200&q=80"
											alt="Tempered Glass for iPhone"
											className="h-full w-full object-cover"
										/>
									</div>
									<div className="space-y-1">
										<div className="font-semibold text-[#0f1c3f]">Tempered Glass for iPhone</div>
										<div className="text-sm text-slate-500">Size: iPhone 7, iPhone 8</div>
										<div className="text-xs text-slate-500">Quantity: 4 items</div>
									</div>
								</div>

								<div className="flex flex-col items-end text-right">
									<div className="text-lg font-bold text-[#0d1b64]">€ 20,00</div>
									<div className="text-xs text-slate-500">€ 5,00 per item</div>
								</div>
							</div>
						</div>

						<div className="bg-slate-50 px-6 py-4 text-center text-sm font-semibold text-[#0d1b64]">
							Have a discount code? Click to enter it.
						</div>
					</section>

					<aside className="flex flex-col gap-4">
						<div className="bg-white p-6 shadow-md">
							<h3 className="text-lg font-semibold text-[#0f1c3f]">Summary</h3>
							<p className="mb-4 mt-2 text-sm text-slate-500">
								The total cost consist of the tax, insurance and the delivery charge.
							</p>
							<div className="space-y-3">
								<div className="flex items-center justify-between text-sm">
									<span className="text-slate-600">Subtotal</span>
									<span className="font-semibold text-[#0d1b64]">€ 56,40</span>
								</div>
								<div className="flex items-center justify-between text-sm">
									<span className="text-slate-600">Delivery</span>
									<span className="font-semibold text-[#0d1b64]">FREE</span>
								</div>
								<div className="flex items-center justify-between text-sm">
									<span className="text-slate-600">Tax</span>
									<span className="font-semibold text-[#0d1b64]">€ 11,84</span>
								</div>
								<div className="flex items-center justify-between text-sm">
									<span className="text-slate-600">Insurance</span>
									<span className="font-semibold text-[#0d1b64]">€ 7,00</span>
								</div>
								<div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-bold text-[#0d1b64]">
									<span>TOTAL:</span>
									<span>€ 75,24</span>
								</div>
							</div>
						</div>

						<div className="flex items-center justify-between bg-white p-4 shadow-md">
							<div className="text-sm font-semibold text-[#0f1c3f]">Delivery</div>
							<button className="flex h-9 w-9 items-center justify-center border border-slate-200 text-[#0d1b64] transition hover:bg-slate-50">
								<PlusIcon />
							</button>
						</div>

						<button className="h-12 bg-[#0d1b64] text-sm font-semibold text-white shadow-md transition hover:brightness-105">
							Next step
						</button>
					</aside>
				</div>

				<div className="mx-auto mt-16 max-w-6xl px-6">
					<div className="border-t border-dashed border-slate-200" />
					<div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
						<InfoCard
							title="Your information is Safe"
							description="The total cost consist of the tax, insurance and the delivery charge."
							icon={<LockIcon />}
						/>
						<InfoCard
							title="Secure checkout"
							description="The total cost consist of the tax, insurance and the delivery charge."
							icon={<ShieldIcon />}
						/>
						<InfoCard
							title="24/7 Support"
							description="The total cost consist of the tax, insurance and the delivery charge."
							icon={<HeadphoneIcon />}
						/>
					</div>
				</div>
			</main>
		</div>
	);
}

function InfoCard({ title, description, icon }: { title: string; description: string; icon: JSX.Element }) {
	return (
		<div className="flex flex-col items-center gap-3 text-center">
			<div className="text-[#f8b133]">
				{icon}
			</div>
			<div className="space-y-1">
				<div className="text-sm font-semibold text-[#0f1c3f]">{title}</div>
				<div className="max-w-xs text-xs text-slate-500 leading-snug">{description}</div>
			</div>
		</div>
	);
}

function ArrowLeftIcon() {
	return (
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
			<path d="M15 18l-6-6 6-6" />
		</svg>
	);
}

function MenuIcon() {
	return (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
			<line x1="3" y1="7" x2="21" y2="7" />
			<line x1="3" y1="12" x2="21" y2="12" />
			<line x1="3" y1="17" x2="21" y2="17" />
		</svg>
	);
}

function PencilIcon() {
	return (
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
			<path d="M12 20h9" />
			<path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
		</svg>
	);
}

function CheckIcon() {
	return (
		<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
			<path d="m5 13 4 4 10-10" />
		</svg>
	);
}

function PlusIcon() {
	return (
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
			<path d="M12 5v14" />
			<path d="M5 12h14" />
		</svg>
	);
}

function LockIcon() {
	return (
		<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
			<rect x="4" y="11" width="16" height="11" rx="2" />
			<path d="M8 11V7a4 4 0 1 1 8 0v4" />
			<path d="M12 16v2" />
		</svg>
	);
}

function ShieldIcon() {
	return (
		<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
			<path d="M12 3 4 6v6c0 5 3.6 9 8 9s8-4 8-9V6Z" />
			<path d="m9 12 2 2 4-4" />
		</svg>
	);
}

function HeadphoneIcon() {
	return (
		<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
			<path d="M3 18v-6a9 9 0 0 1 18 0v6" />
			<path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
			<path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3" />
		</svg>
	);
}
