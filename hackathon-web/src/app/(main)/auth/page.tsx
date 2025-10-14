"use client";

import  Button  from '@/ui/Button';
import { Input } from '@/ui/Input';
import React, {useState} from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/ui/Card';
import {Label} from "@/ui/Label";
import { Lock, User } from 'lucide-react';
import { toast } from 'sonner';
import {login} from "@/api/services/authService/service";
import {useRouter} from "next/navigation";
import {getClaims} from "@/utils";

export default function AdminLogin() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const { replace } = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const result = await login(username, password);

            // Если login возвращает null / undefined / false — ошибка
            if (!result || !result.value) {
                toast.error('Неверные имя пользователя или пароль');
                setIsLoading(false);
                return;
            }

            // Успешный вход
            toast.success('Успешно!');
            document.cookie = `token=${result.value}; path=/`;

            const role = getClaims(result.value);
            switch (role) {
                case 'Редактор':
                    replace('/editor');
                    break;
                case 'Администратор':
                    replace('/admin');
                    break;
                default:
                    replace('/');
                    break;
            }
        } catch (error) {
            console.error('Login error:', error);
            toast.error('Произошла ошибка при входе. Попробуйте позже.');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <div className="mx-auto h-12 w-12 bg-primary rounded-full flex items-center justify-center">
                        <Lock className="h-6 w-6 text-white" />
                    </div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Вход в систему управления
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        ЦОДД Смоленск - Панель управления контентом
                    </p>
                </div>

                <Card className="w-full">
                    <CardHeader>
                        <CardTitle>Авторизация</CardTitle>
                        <CardDescription>
                            Введите ваши учетные данные для доступа к системе управления
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <Label htmlFor="username">Имя пользователя</Label>
                                <div className="mt-1 relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <Input
                                        id="username"
                                        name="username"
                                        type="text"
                                        required
                                        className="pl-10"
                                        placeholder="Введите имя пользователя"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="password">Пароль</Label>
                                <div className="mt-1 relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <Input
                                        id="password"
                                        name="password"
                                        type="password"
                                        required
                                        className="pl-10"
                                        placeholder="Введите пароль"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <Button
                                    type="submit"
                                    className="w-full flex justify-center p-2 bg-primary hover:bg-primary"
                                >
                                    {isLoading ? 'Вход...' : 'Войти'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}