using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TrafficProcessingApi.ContentManager.Context.Migrations
{
    /// <inheritdoc />
    public partial class RemoveMaterialPicture : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "MaterialPicture");

            migrationBuilder.AddColumn<Guid>(
                name: "PictureId",
                table: "Material",
                type: "uuid",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.CreateIndex(
                name: "IX_Material_PictureId",
                table: "Material",
                column: "PictureId");

            migrationBuilder.AddForeignKey(
                name: "FK_Material_Picture_PictureId",
                table: "Material",
                column: "PictureId",
                principalTable: "Picture",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Material_Picture_PictureId",
                table: "Material");

            migrationBuilder.DropIndex(
                name: "IX_Material_PictureId",
                table: "Material");

            migrationBuilder.DropColumn(
                name: "PictureId",
                table: "Material");

            migrationBuilder.CreateTable(
                name: "MaterialPicture",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    MaterialId = table.Column<Guid>(type: "uuid", nullable: false),
                    PictureId = table.Column<Guid>(type: "uuid", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MaterialPicture", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MaterialPicture_Material_MaterialId",
                        column: x => x.MaterialId,
                        principalTable: "Material",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_MaterialPicture_Picture_PictureId",
                        column: x => x.PictureId,
                        principalTable: "Picture",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_MaterialPicture_MaterialId",
                table: "MaterialPicture",
                column: "MaterialId");

            migrationBuilder.CreateIndex(
                name: "IX_MaterialPicture_PictureId",
                table: "MaterialPicture",
                column: "PictureId");
        }
    }
}
