varvar builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllersWithViews();

// Agregar la configuración para acceder al session
builder.Services.AddHttpContextAccessor();

builder.Services.AddSession(session =>
{
    session.IdleTimeout = TimeSpan.FromSeconds(60);
    session.Cookie.HttpOnly = true;
    session.Cookie.IsEssential = false;
    session.Cookie.Name = "DANIEL-CLINIC-COOKIE";
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseRouting();

app.UseAuthorization();

app.UseStaticFiles();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.UseSession();

app.Run();