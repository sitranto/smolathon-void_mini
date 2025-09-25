using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TrafficProcessingApi.ContentManager.Context.Migrations
{
    /// <inheritdoc />
    public partial class AddMimeTypeInPicture : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "MimeType",
                table: "Picture",
                type: "text",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "MimeType",
                table: "Picture");
        }
    }
}
