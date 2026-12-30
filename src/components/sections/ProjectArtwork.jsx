const HotelPreview = () => (
    <div className="absolute inset-5 grid grid-cols-[0.6fr_1.4fr] overflow-hidden rounded-xl border border-white/60 bg-[#fffdf8] shadow-xl">
        <div className="space-y-3 bg-[#214d40] p-3">
            <span className="block h-2 w-10 rounded-full bg-white/80" />
            <span className="block h-1.5 w-8 rounded-full bg-white/35" />
            <span className="block h-1.5 w-7 rounded-full bg-white/35" />
            <span className="block h-1.5 w-9 rounded-full bg-white/35" />
        </div>
        <div className="p-3">
            <div className="flex items-center justify-between">
                <span className="h-2 w-16 rounded-full bg-[#26362f]/80" />
                <span className="h-4 w-4 rounded-full bg-[#d8e8dc]" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
                {["#dcebe1", "#f1e7d4", "#dcebe1"].map((color, index) => (
                    <span key={index} className="h-12 rounded-md" style={{ backgroundColor: color }} />
                ))}
            </div>
            <div className="mt-3 space-y-2">
                <span className="block h-1.5 w-full rounded-full bg-[#e6e2d9]" />
                <span className="block h-1.5 w-3/4 rounded-full bg-[#e6e2d9]" />
            </div>
        </div>
    </div>
);

const StudyPreview = () => (
    <>
        <div className="absolute left-[12%] top-[24%] h-24 w-20 rotate-[-8deg] rounded-xl border border-white/70 bg-[#d9e8e2] p-3 shadow-lg">
            <span className="block h-2 w-8 rounded-full bg-[#2d6551]/70" />
            <span className="mt-3 block h-1.5 w-full rounded-full bg-[#2d6551]/20" />
            <span className="mt-2 block h-1.5 w-3/4 rounded-full bg-[#2d6551]/20" />
        </div>
        <div className="absolute left-1/2 top-[12%] h-36 w-[5.5rem] -translate-x-1/2 rounded-[1.25rem] border-[3px] border-[#26362f] bg-[#fffdf8] p-2 shadow-xl">
            <div className="h-full rounded-[0.9rem] bg-[#f2eee4] p-2">
                <span className="block h-1.5 w-8 rounded-full bg-[#2d6551]" />
                <span className="mt-3 block h-10 rounded-lg bg-[#c8ded3]" />
                <span className="mt-2 block h-1.5 w-full rounded-full bg-[#cfcac0]" />
                <span className="mt-1.5 block h-1.5 w-3/4 rounded-full bg-[#cfcac0]" />
            </div>
        </div>
        <div className="absolute right-[10%] top-[45%] h-20 w-20 rotate-[8deg] rounded-xl border border-white/70 bg-[#f0dfc8] p-3 shadow-lg">
            <span className="block h-2 w-8 rounded-full bg-[#a87928]/70" />
            <span className="mt-3 block h-1.5 w-full rounded-full bg-[#a87928]/20" />
            <span className="mt-2 block h-1.5 w-2/3 rounded-full bg-[#a87928]/20" />
        </div>
    </>
);

const PaymentPreview = () => (
    <div className="absolute inset-x-7 inset-y-6 grid grid-cols-[1fr_0.8fr] gap-3">
        <div className="flex flex-col justify-between rounded-xl bg-[#fffdf8] p-4 shadow-xl">
            <div>
                <span className="block h-2 w-14 rounded-full bg-[#26362f]/80" />
                <span className="mt-5 block font-display text-2xl text-[#2d6551]">Rs. 4,250</span>
                <span className="mt-1 block h-1.5 w-16 rounded-full bg-[#d8d4ca]" />
            </div>
            <div className="flex items-end gap-1">
                {[22, 34, 27, 46, 38, 54, 42].map((height, index) => (
                    <span key={index} className="flex-1 rounded-t-sm bg-[#79a58f]" style={{ height }} />
                ))}
            </div>
        </div>
        <div className="flex flex-col items-center justify-center rounded-xl border border-white/70 bg-[#e5efe8] p-3 shadow-lg">
            <div className="grid grid-cols-5 gap-1" aria-hidden="true">
                {Array.from({ length: 25 }, (_, index) => (
                    <span key={index} className={`h-2 w-2 rounded-[1px] ${index % 3 === 0 || index % 5 === 0 ? "bg-[#214d40]" : "bg-[#90b29e]"}`} />
                ))}
            </div>
            <span className="mt-3 h-1.5 w-12 rounded-full bg-[#214d40]/50" />
        </div>
    </div>
);

const CalculatorPreview = () => (
    <div className="absolute left-1/2 top-1/2 w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/70 bg-[#fffdf8] p-4 shadow-xl">
        <div className="flex items-center justify-between">
            <span className="h-2 w-12 rounded-full bg-[#26362f]/70" />
            <span className="h-2 w-8 rounded-full bg-[#d4c9ad]" />
        </div>
        <div className="mt-4 rounded-lg bg-[#edf1e9] px-3 py-2 text-right font-display text-2xl text-[#214d40]">
            1,250.00
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
            {Array.from({ length: 12 }, (_, index) => (
                <span
                    key={index}
                    className={`h-7 rounded-md ${index % 4 === 3 ? "bg-[#d5e5da]" : "bg-[#f0eee7]"}`}
                />
            ))}
        </div>
    </div>
);

const artworkByProject = {
    "hotel-management": HotelPreview,
    studymate: StudyPreview,
    campuspay: PaymentPreview,
    "smart-calculator": CalculatorPreview,
};

const ProjectArtwork = ({ project, index }) => {
    const Preview = artworkByProject[project.id];

    return (
        <div
            role="img"
            aria-label={`Illustrated interface preview for ${project.name}`}
            className={`relative aspect-[1.45] w-full overflow-hidden ${
                index % 2 === 0 ? "bg-[#dce8df]" : "bg-[#ebe3d5]"
            }`}
        >
            <div className="absolute -right-10 -top-14 h-40 w-40 rounded-full border border-white/50" />
            <div className="absolute -bottom-16 -left-8 h-40 w-40 rounded-full border border-white/50" />
            <span aria-hidden="true" className="absolute left-4 top-4 font-display text-3xl text-[#214d40]/70">
                {String(index + 1).padStart(2, "0")}
            </span>
            <Preview />
        </div>
    );
};

export default ProjectArtwork;
