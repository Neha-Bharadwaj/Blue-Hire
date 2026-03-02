export const register_me = async (formData) => {
    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL || ''}/api/auth/register`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            }
        );

        const data = await res.json();   // ✅ FIX 1
        return data;
    } catch (error) {
        console.log('error in register (service) => ', error);
        return { success: false, message: 'Something went wrong' };
    }
};

export const login_me = async (formData) => {
    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL || ''}/api/auth/login`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            }
        );

        const data = await res.json();   // ✅ FIX 1
        return data;
    } catch (error) {
        console.log('error in login (service) => ', error);
        return { success: false, message: 'Something went wrong' };
    }
};

export const forget_password = async (formData) => {
    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL || ''}/api/auth/forgetPassword`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            }
        );

        const data = await res.json();   // ✅ FIX 1
        return data;
    } catch (error) {
        console.log('error in forget Password (service) => ', error);
        return { success: false, message: 'Something went wrong' };
    }
};
