interface WelcomeProps {
    username: string;
    isPremium: boolean;
}

function Welcome({ username, isPremium }: WelcomeProps) {
    return (
        <div>
            {isPremium ? (
                <h1>Welcome back, premium user, {username}!</h1>
            ) : (
                <h1>Welcome, guest</h1>
            )}
        </div>
    );
}

export default Welcome