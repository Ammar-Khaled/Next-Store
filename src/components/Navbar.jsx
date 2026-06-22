import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link href="/" className="navbar-brand">
          Store
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link href="/products" className="nav-link">
                Products
              </Link>
            </li>
            {session && (
              <li className="nav-item">
                <Link href="/products/new" className="nav-link">
                  Create Product
                </Link>
              </li>
            )}
          </ul>
          <div className="d-flex align-items-center gap-3">
            {session ? (
              <>
                <span className="text-light fs-6">
                  {session.user.name || session.user.email}
                </span>
                {session.user.image && (
                  <img
                    src={session.user.image}
                    alt="Profile"
                    className="rounded-circle border border-secondary"
                    style={{ width: '32px', height: '32px' }}
                  />
                )}
                <button
                  onClick={() => signOut()}
                  className="btn btn-outline-light btn-sm rounded-pill px-3"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <button
                onClick={() => signIn()}
                className="btn btn-outline-light btn-sm rounded-pill px-3"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
