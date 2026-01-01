import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const Breadcrumb = () => {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    // Don't show on root if it's empty, or add "Home"
    if (pathnames.length === 0) return null;

    return (
        <div className="flex items-center text-sm font-medium tracking-wide">
            <span className="text-slate-500 mx-2 text-xs">/</span>
            {pathnames.map((name, index) => {
                const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
                const isLast = index === pathnames.length - 1;
                const displayName = name.charAt(0).toUpperCase() + name.slice(1);

                return (
                    <div key={name} className="flex items-center">
                        {isLast ? (
                            <span className="text-primary text-glow drop-shadow-sm">{displayName}</span>
                        ) : (
                            <Link to={routeTo} className="text-slate-400 hover:text-white transition-colors">
                                {displayName}
                            </Link>
                        )}
                        {!isLast && <span className="text-slate-500 mx-2 text-xs">/</span>}
                    </div>
                );
            })}
        </div>
    );
};

export default Breadcrumb;
